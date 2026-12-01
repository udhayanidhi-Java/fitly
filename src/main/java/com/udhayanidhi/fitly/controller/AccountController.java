package com.udhayanidhi.fitly.controller;

import com.udhayanidhi.fitly.model.JobDescription;
import com.udhayanidhi.fitly.model.MatchResult;
import com.udhayanidhi.fitly.model.Resume;
import com.udhayanidhi.fitly.model.User;
import com.udhayanidhi.fitly.repository.JobDescriptionRepository;
import com.udhayanidhi.fitly.repository.MatchResultRepository;
import com.udhayanidhi.fitly.repository.ResumeFileRepository;
import com.udhayanidhi.fitly.repository.ResumeRepository;
import com.udhayanidhi.fitly.repository.UserImageRepository;
import com.udhayanidhi.fitly.repository.UserProfileRepository;
import com.udhayanidhi.fitly.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class AccountController {

    private final UserRepository userRepository;
    private final ResumeRepository resumeRepository;
    private final MatchResultRepository matchResultRepository;
    private final ResumeFileRepository resumeFileRepository;
    private final JobDescriptionRepository jobDescriptionRepository;
    private final UserImageRepository userImageRepository;
    private final UserProfileRepository userProfileRepository;

    public AccountController(UserRepository userRepository,
                             ResumeRepository resumeRepository,
                             MatchResultRepository matchResultRepository,
                             ResumeFileRepository resumeFileRepository,
                             JobDescriptionRepository jobDescriptionRepository,
                             UserImageRepository userImageRepository,
                             UserProfileRepository userProfileRepository) {
        this.userRepository = userRepository;
        this.resumeRepository = resumeRepository;
        this.matchResultRepository = matchResultRepository;
        this.resumeFileRepository = resumeFileRepository;
        this.jobDescriptionRepository = jobDescriptionRepository;
        this.userImageRepository = userImageRepository;
        this.userProfileRepository = userProfileRepository;
    }

    @DeleteMapping("/api/me")
    @Transactional
    public ResponseEntity<Void> deleteMyAccount(Authentication authentication) {
        String email = authentication.getName();
        User user = userRepository.findByEmail(email).orElse(null);
        if (user == null) {
            return ResponseEntity.notFound().build();
        }

        List<Resume> resumes = resumeRepository.findByUserEmailOrderByUploadedAtDesc(email);
        for (Resume resume : resumes) {
            List<MatchResult> matches = matchResultRepository.findByResumeId(resume.getId());
            matchResultRepository.deleteAll(matches);
        }
        matchResultRepository.flush();

        for (Resume resume : resumes) {
            resumeFileRepository.findByResumeId(resume.getId())
                    .ifPresent(resumeFileRepository::delete);
        }
        resumeFileRepository.flush();

        resumeRepository.deleteAll(resumes);
        resumeRepository.flush();

        List<JobDescription> jobs = jobDescriptionRepository.findByUserId(user.getId());
        jobDescriptionRepository.deleteAll(jobs);
        jobDescriptionRepository.flush();

        userImageRepository.deleteByUserEmail(email);
        userProfileRepository.deleteByUserEmail(email);

        userRepository.delete(user);
        return ResponseEntity.noContent().build();
    }
}