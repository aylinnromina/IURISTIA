package com.iuristia.api.contact;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.time.Instant;
import java.util.Map;

@RestController
@RequestMapping("/api/public/contact")
public class ContactController {

    @PostMapping
    @ResponseStatus(HttpStatus.ACCEPTED)
    public Map<String, Object> submit(@Valid @RequestBody ContactRequest request) {
        // Fase siguiente: persistir la solicitud y enviarla al correo institucional.
        return Map.of("status", "accepted", "receivedAt", Instant.now());
    }
}
