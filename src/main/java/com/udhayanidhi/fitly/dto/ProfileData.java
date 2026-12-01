package com.udhayanidhi.fitly.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record ProfileData(
    @Size(max = 100) String currentCity,
    @Pattern(regexp = "FRESHER|EXPERIENCED") String experienceLevel,
    @Min(0) @Max(50) Integer experienceYears,
    @Size(max = 1000) String skills,
    @Size(max = 150) String degree,
    @Size(max = 200) String college,
    @Min(1990) @Max(2100) Integer graduationYear,
    @Size(max = 20) String cgpa,
    @Size(max = 600) String about,
    @Size(max = 3000) String summary,
    @Size(max = 6000) String projects,
    @Size(max = 4000) String achievements,
    @Pattern(regexp = "^[0-9+() \\-]{6,20}$", message = "Phone number looks invalid") String phone,
    @Pattern(regexp = "^https?://\\S+$", message = "LinkedIn link must start with https://") @Size(max = 300) String linkedin,
    @Pattern(regexp = "^https?://\\S+$", message = "GitHub link must start with https://") @Size(max = 300) String github,
    @Pattern(regexp = "^https?://\\S+$", message = "Portfolio link must start with https://") @Size(max = 300) String portfolio
) {
    public static ProfileData empty() {
        return new ProfileData(null, null, null, null, null, null, null, null,
            null, null, null, null, null, null, null, null);
    }
}