package com.udhayanidhi.fitly.service;

import com.udhayanidhi.fitly.model.Resume;
import com.udhayanidhi.fitly.model.ResumeFile;
import com.udhayanidhi.fitly.model.User;
import com.udhayanidhi.fitly.repository.ResumeFileRepository;
import com.udhayanidhi.fitly.repository.ResumeRepository;
import com.udhayanidhi.fitly.repository.UserRepository;
import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
public class ResumeService {
    private final ResumeRepository resumeRepository;
    private final UserRepository userRepository;
    private final ResumeFileRepository fileRepository;

    public ResumeService(ResumeRepository resumeRepository,
                         UserRepository userRepository,
                         ResumeFileRepository fileRepository) {
        this.resumeRepository = resumeRepository;
        this.userRepository = userRepository;
        this.fileRepository = fileRepository;
    }

    @Transactional
    public Resume upload(String email, MultipartFile file) {
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new IllegalArgumentException("User not found"));
        if (file.isEmpty()) {
            throw new IllegalArgumentException("File is empty");
        }
        byte[] bytes;
        String text;
        try {
            bytes = file.getBytes();
            try (PDDocument doc = Loader.loadPDF(bytes)) {
                text = new PDFTextStripper().getText(doc);
            }
        } catch (IOException e) {
            throw new IllegalArgumentException("Please upload a valid PDF file");
        }
        Resume resume = new Resume();
        resume.setUser(user);
        resume.setFileName(file.getOriginalFilename());
        resume.setContent(text);
        Resume saved = resumeRepository.save(resume);

        ResumeFile stored = new ResumeFile();
        stored.setResume(saved);
        stored.setData(bytes);
        fileRepository.save(stored);
        return saved;
    }

    public List<Resume> listMine(String email) {
        return resumeRepository.findByUserEmailOrderByUploadedAtDesc(email);
    }

    public Set<Long> idsWithFile(String email) {
        return new HashSet<>(fileRepository.findResumeIdsByUserEmail(email));
    }

    public ResumeFile getFile(String email, Long resumeId) {
        resumeRepository.findById(resumeId)
            .filter(r -> r.getUser().getEmail().equals(email))
            .orElseThrow(() -> new IllegalArgumentException("Resume not found"));
        return fileRepository.findByResumeId(resumeId)
            .orElseThrow(() -> new IllegalArgumentException("The original file was not saved for this resume"));
    }
}