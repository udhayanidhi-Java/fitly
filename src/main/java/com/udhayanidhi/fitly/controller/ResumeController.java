package com.udhayanidhi.fitly.controller;

import com.udhayanidhi.fitly.dto.ResumeSummary;
import com.udhayanidhi.fitly.model.ResumeFile;
import com.udhayanidhi.fitly.service.ResumeService;
import org.springframework.http.CacheControl;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Set;

@RestController
@RequestMapping("/api/resumes")
public class ResumeController {
    private final ResumeService resumeService;

    public ResumeController(ResumeService resumeService) {
        this.resumeService = resumeService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ResumeSummary upload(Authentication authentication, @RequestParam MultipartFile file) {
        return ResumeSummary.from(resumeService.upload(authentication.getName(), file), true);
    }

    @GetMapping
    public List<ResumeSummary> listMine(Authentication authentication) {
        Set<Long> withFile = resumeService.idsWithFile(authentication.getName());
        return resumeService.listMine(authentication.getName()).stream()
            .map(r -> ResumeSummary.from(r, withFile.contains(r.getId())))
            .toList();
    }

    @GetMapping("/{id}/file")
    public ResponseEntity<byte[]> file(Authentication authentication, @PathVariable Long id) {
        ResumeFile f = resumeService.getFile(authentication.getName(), id);
        String name = f.getResume().getFileName();
        if (name == null || name.isBlank()) {
            name = "resume.pdf";
        }
        return ResponseEntity.ok()
            .contentType(MediaType.APPLICATION_PDF)
            .cacheControl(CacheControl.noStore())
            .header(HttpHeaders.CONTENT_DISPOSITION,
                ContentDisposition.inline().filename(name, StandardCharsets.UTF_8).build().toString())
            .body(f.getData());
    }
}