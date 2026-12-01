package com.udhayanidhi.fitly.controller;

import com.udhayanidhi.fitly.dto.ProfileData;
import com.udhayanidhi.fitly.model.User;
import com.udhayanidhi.fitly.model.UserProfile;
import com.udhayanidhi.fitly.repository.UserProfileRepository;
import com.udhayanidhi.fitly.repository.UserRepository;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/profile")
public class ProfileDetailsController {
    private final UserProfileRepository profileRepository;
    private final UserRepository userRepository;

    public ProfileDetailsController(UserProfileRepository profileRepository, UserRepository userRepository) {
        this.profileRepository = profileRepository;
        this.userRepository = userRepository;
    }

    @GetMapping
    public ProfileData get(Authentication authentication) {
        return profileRepository.findByUserEmail(authentication.getName())
            .map(ProfileDetailsController::toData)
            .orElseGet(ProfileData::empty);
    }

    @PutMapping
    public ProfileData save(Authentication authentication, @Valid @RequestBody ProfileData data) {
        UserProfile p = profileRepository.findByUserEmail(authentication.getName()).orElseGet(() -> {
            User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
            UserProfile created = new UserProfile();
            created.setUser(user);
            return created;
        });
        p.setCurrentCity(data.currentCity());
        p.setExperienceLevel(data.experienceLevel());
        p.setExperienceYears(data.experienceYears());
        p.setSkills(data.skills());
        p.setDegree(data.degree());
        p.setCollege(data.college());
        p.setGraduationYear(data.graduationYear());
        p.setCgpa(data.cgpa());
        p.setAbout(data.about());
        p.setSummary(data.summary());
        p.setProjects(data.projects());
        p.setAchievements(data.achievements());
        p.setPhone(data.phone());
        p.setLinkedin(data.linkedin());
        p.setGithub(data.github());
        p.setPortfolio(data.portfolio());
        return toData(profileRepository.save(p));
    }

    private static ProfileData toData(UserProfile p) {
        return new ProfileData(p.getCurrentCity(), p.getExperienceLevel(), p.getExperienceYears(),
            p.getSkills(), p.getDegree(), p.getCollege(), p.getGraduationYear(), p.getCgpa(),
            p.getAbout(), p.getSummary(), p.getProjects(), p.getAchievements(),
            p.getPhone(), p.getLinkedin(), p.getGithub(), p.getPortfolio());
    }
}