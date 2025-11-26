package com.Finfactor.NASA_APOD_Explorer.controller;

import com.Finfactor.NASA_APOD_Explorer.model.ApodResponse;
import com.Finfactor.NASA_APOD_Explorer.service.ApodService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/apod")
@CrossOrigin(origins = "*")
public class ApodController {

    private final ApodService service;

    public ApodController(ApodService service) {
        this.service = service;
    }

    @GetMapping("/today")
    public ResponseEntity<?> today() {
        ApodResponse apod = service.getApodByDate(null);
        return ResponseEntity.ok(apod);
    }

    @GetMapping("/date")
    public ResponseEntity<?> byDate(@RequestParam String date) {
        if (date == null || !date.matches("^\\d{4}-\\d{2}-\\d{2}$")) {
            return ResponseEntity.badRequest().body("Date must be in YYYY-MM-DD format");
        }
        ApodResponse apod = service.getApodByDate(date);
        if (apod == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(apod);
    }

    @GetMapping("/recent")
    public ResponseEntity<?> recent(@RequestParam(defaultValue = "10") int count) {
        if (count < 1 || count > 30) count = 10;
        List<ApodResponse> list = service.getRecent(count);
        return ResponseEntity.ok(list);
    }
}