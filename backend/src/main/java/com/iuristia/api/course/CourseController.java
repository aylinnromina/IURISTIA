package com.iuristia.api.course;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

import static org.springframework.http.HttpStatus.NOT_FOUND;

@RestController
@RequestMapping("/api/public/courses")
public class CourseController {
    private final List<CourseResponse> courses = List.of(
        new CourseResponse(
            "bases-legales-para-emprender", "Derecho corporativo",
            "Bases legales para emprender",
            "Estructura jurídica, protección patrimonial y decisiones esenciales para comenzar un negocio con orden.",
            "6 horas", "Inicial", "$1,290 MXN", "Emprendedores y PyMEs",
            "https://hotmart.com/es/marketplace"
        ),
        new CourseResponse(
            "contratos-sin-letra-pequena", "Contratos",
            "Contratos sin letra pequeña",
            "Lectura, negociación y documentación de acuerdos para prevenir riesgos y conflictos.",
            "4 horas", "Intermedio", "$990 MXN", "Profesionistas y empresas",
            "https://hotmart.com/es/marketplace"
        ),
        new CourseResponse(
            "proteccion-de-datos-para-pymes", "Cumplimiento",
            "Protección de datos para PyMEs",
            "Avisos de privacidad, derechos ARCO y medidas prácticas para tratar información responsablemente.",
            "3 horas", "Inicial", "$890 MXN", "Empresas y responsables de área",
            "https://hotmart.com/es/marketplace"
        )
    );

    @GetMapping
    public List<CourseResponse> findAll() {
        return courses;
    }

    @GetMapping("/{slug}")
    public CourseResponse findBySlug(@PathVariable String slug) {
        return courses.stream()
            .filter(course -> course.slug().equals(slug))
            .findFirst()
            .orElseThrow(() -> new ResponseStatusException(NOT_FOUND, "Curso no encontrado"));
    }
}
