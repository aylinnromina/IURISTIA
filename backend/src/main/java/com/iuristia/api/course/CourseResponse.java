package com.iuristia.api.course;

public record CourseResponse(
    String slug,
    String category,
    String title,
    String description,
    String duration,
    String level,
    String price,
    String audience,
    String hotmartUrl
) {}
