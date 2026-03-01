"""
PDFLoom - PDF Processing Service
FastAPI application for merging and splitting PDF files.
Fully in-memory — no temp files, Railway-ready.
"""

import io
import zipfile
from typing import List, Optional

from fastapi import FastAPI, File, UploadFile, HTTPException, Form
from fastapi.responses import HTMLResponse, StreamingResponse
from fastapi.middleware.cors import CORSMiddleware
from pypdf import PdfWriter, PdfReader

# ── App Setup ──────────────────────────────────────────────────────────────────

app = FastAPI(
    title="PDFLoom",
    description="Merge and split your PDFs with ease.",
    version="2.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Helpers ────────────────────────────────────────────────────────────────────

def parse_page_ranges(ranges_str: str, total_pages: int) -> List[List[int]]:
    """
    Parse a page range string like "1-3, 5, 7-9" into groups of 0-indexed page numbers.
    e.g. "1-3, 5" → [[0,1,2], [4]]
    """
    groups: List[List[int]] = []
    for part in ranges_str.split(","):
        part = part.strip()
        if not part:
            continue
        if "-" in part:
            start_s, end_s = part.split("-", 1)
            start, end = int(start_s.strip()), int(end_s.strip())
            if start < 1 or end > total_pages or start > end:
                raise HTTPException(
                    status_code=400,
                    detail=f"Invalid range '{part}'. PDF has {total_pages} pages."
                )
            groups.append(list(range(start - 1, end)))
        else:
            page = int(part)
            if page < 1 or page > total_pages:
                raise HTTPException(
                    status_code=400,
                    detail=f"Page {page} out of range. PDF has {total_pages} pages."
                )
            groups.append([page - 1])
    return groups


# ── Routes ─────────────────────────────────────────────────────────────────────

@app.get("/", response_class=HTMLResponse)
async def root():
    return HTMLResponse("<h1>PDFLoom API is running.</h1>")


@app.post("/merge")
async def merge_pdfs(files: List[UploadFile] = File(...)):
    """Merge two or more PDFs into one. Fully in-memory."""
    if len(files) < 2:
        raise HTTPException(status_code=400, detail="Please upload at least 2 PDF files.")

    for f in files:
        if not f.filename.lower().endswith(".pdf"):
            raise HTTPException(status_code=400, detail=f"'{f.filename}' is not a PDF.")

    writer = PdfWriter()

    for upload in files:
        contents = await upload.read()
        reader = PdfReader(io.BytesIO(contents))
        for page in reader.pages:
            writer.add_page(page)

    output = io.BytesIO()
    writer.write(output)
    output.seek(0)

    return StreamingResponse(
        output,
        media_type="application/pdf",
        headers={"Content-Disposition": 'attachment; filename="merged.pdf"'},
    )


@app.post("/split")
async def split_pdf(
    file: UploadFile = File(...),
    mode: str = Form(...),
    ranges: Optional[str] = Form(None),
):
    """Split a PDF. Returns a ZIP of split PDFs. Fully in-memory."""
    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are accepted.")

    contents = await file.read()
    reader = PdfReader(io.BytesIO(contents))
    total_pages = len(reader.pages)

    if total_pages == 0:
        raise HTTPException(status_code=400, detail="The PDF has no pages.")

    if mode == "every":
        groups = [[i] for i in range(total_pages)]
        names  = [f"page_{i+1}.pdf" for i in range(total_pages)]
    elif mode == "ranges":
        if not ranges or not ranges.strip():
            raise HTTPException(status_code=400, detail="Please provide page ranges.")
        groups = parse_page_ranges(ranges, total_pages)
        names  = [f"split_{i+1}.pdf" for i in range(len(groups))]
    else:
        raise HTTPException(status_code=400, detail="mode must be 'every' or 'ranges'.")

    zip_buffer = io.BytesIO()
    with zipfile.ZipFile(zip_buffer, "w", zipfile.ZIP_DEFLATED) as zf:
        for name, page_indices in zip(names, groups):
            writer = PdfWriter()
            for idx in page_indices:
                writer.add_page(reader.pages[idx])
            pdf_buffer = io.BytesIO()
            writer.write(pdf_buffer)
            zf.writestr(name, pdf_buffer.getvalue())

    zip_buffer.seek(0)
    base_name = file.filename.replace(".pdf", "")

    return StreamingResponse(
        zip_buffer,
        media_type="application/zip",
        headers={"Content-Disposition": f'attachment; filename="{base_name}_split.zip"'},
    )


@app.get("/health")
async def health():
    return {"status": "ok", "service": "PDFLoom", "version": "2.0.0"}


# ── Entry Point ────────────────────────────────────────────────────────────────

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)