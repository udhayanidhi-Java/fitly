package com.udhayanidhi.fitly.repository;

import com.udhayanidhi.fitly.model.ResumeFile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface ResumeFileRepository extends JpaRepository<ResumeFile, Long> {
    Optional<ResumeFile> findByResumeId(Long resumeId);

    @Query("select f.resume.id from ResumeFile f where f.resume.user.email = :email")
    List<Long> findResumeIdsByUserEmail(@Param("email") String email);
}