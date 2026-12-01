package com.udhayanidhi.fitly.controller;

import com.udhayanidhi.fitly.model.User;
import com.udhayanidhi.fitly.model.UserImage;
import com.udhayanidhi.fitly.repository.UserImageRepository;
import com.udhayanidhi.fitly.repository.UserRepository;
import org.springframework.http.CacheControl;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Optional;
import java.util.Set;

@RestController
@RequestMapping("/api/profile/image")
public class ProfileImageController {
    private static final long MAX_BYTES = 2L * 1024 * 1024;
    private static final Set<String> KINDS = Set.of("picture", "banner");

    private final UserImageRepository imageRepository;
    private final UserRepository userRepository;

    public ProfileImageController(UserImageRepository imageRepository, UserRepository userRepository) {
        this.imageRepository = imageRepository;
        this.userRepository = userRepository;
    }

    @GetMapping("/{kind}")
    public ResponseEntity<byte[]> get(Authentication authentication, @PathVariable String kind) {
        checkKind(kind);
        Optional<UserImage> found = imageRepository.findByUserEmailAndKind(authentication.getName(), kind);
        if (found.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        UserImage img = found.get();
        return ResponseEntity.ok()
            .contentType(MediaType.parseMediaType(img.getContentType()))
            .cacheControl(CacheControl.noStore())
            .body(img.getData());
    }

    @PostMapping("/{kind}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void upload(Authentication authentication, @PathVariable String kind, @RequestParam MultipartFile file) {
        checkKind(kind);
        if (file.isEmpty()) {
            throw new IllegalArgumentException("File is empty");
        }
        if (file.getSize() > MAX_BYTES) {
            throw new IllegalArgumentException("Image must be 2 MB or smaller");
        }
        byte[] bytes;
        try {
            bytes = file.getBytes();
        } catch (IOException e) {
            throw new IllegalArgumentException("Could not read the image");
        }
        String type = detect(bytes);
        if (type == null) {
            throw new IllegalArgumentException("Please upload a PNG, JPG or WebP image");
        }
        UserImage img = imageRepository.findByUserEmailAndKind(authentication.getName(), kind).orElseGet(() -> {
            User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
            UserImage created = new UserImage();
            created.setUser(user);
            created.setKind(kind);
            return created;
        });
        img.setContentType(type);
        img.setData(bytes);
        imageRepository.save(img);
    }

    @DeleteMapping("/{kind}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void remove(Authentication authentication, @PathVariable String kind) {
        checkKind(kind);
        imageRepository.findByUserEmailAndKind(authentication.getName(), kind)
            .ifPresent(imageRepository::delete);
    }

    private static void checkKind(String kind) {
        if (!KINDS.contains(kind)) {
            throw new IllegalArgumentException("Unknown image type");
        }
    }

    private static String detect(byte[] b) {
        if (b.length > 12 && (b[0] & 0xFF) == 0x89 && b[1] == 'P' && b[2] == 'N' && b[3] == 'G') {
            return "image/png";
        }
        if (b.length > 3 && (b[0] & 0xFF) == 0xFF && (b[1] & 0xFF) == 0xD8 && (b[2] & 0xFF) == 0xFF) {
            return "image/jpeg";
        }
        if (b.length > 12 && b[0] == 'R' && b[1] == 'I' && b[2] == 'F' && b[3] == 'F'
            && b[8] == 'W' && b[9] == 'E' && b[10] == 'B' && b[11] == 'P') {
            return "image/webp";
        }
        return null;
    }
}