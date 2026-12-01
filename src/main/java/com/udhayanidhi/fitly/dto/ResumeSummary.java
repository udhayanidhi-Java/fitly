package com.udhayanidhi.fitly.dto;

import com.udhayanidhi.fitly.model.Resume;
import java.time.LocalDateTime;

public record ResumeSummary(Long id, String fileName, LocalDateTime uploadedAt, boolean hasFile) {
    public static ResumeSummary from(Resume r, boolean hasFile) {
        return new ResumeSummary(r.getId(), r.getFileName(), r.getUploadedAt(), hasFile);
    }
}