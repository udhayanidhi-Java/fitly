package com.udhayanidhi.fitly.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class SpaController {

    @GetMapping({
        "/login",
        "/dashboard",
        "/app",
        "/guides",
        "/guides/{slug}",
        "/templates",
        "/templates/{id}",
        "/privacy"
    })
    public String forwardToReact() {
        return "forward:/index.html";
    }
}