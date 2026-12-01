package com.udhayanidhi.fitly.repository;

import com.udhayanidhi.fitly.model.UserImage;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UserImageRepository extends JpaRepository<UserImage, Long> {
    Optional<UserImage> findByUserEmailAndKind(String email, String kind);

    void deleteByUserEmail(String email);
}