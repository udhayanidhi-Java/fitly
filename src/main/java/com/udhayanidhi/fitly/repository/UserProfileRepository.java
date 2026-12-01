package com.udhayanidhi.fitly.repository;

import com.udhayanidhi.fitly.model.UserProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UserProfileRepository extends JpaRepository<UserProfile, Long> {
    Optional<UserProfile> findByUserEmail(String email);

    void deleteByUserEmail(String email);
}