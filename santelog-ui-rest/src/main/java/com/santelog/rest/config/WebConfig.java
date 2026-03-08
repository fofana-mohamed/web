package com.santelog.rest.config;

import com.santelog.rest.model.CalendarEntryType;
import com.santelog.rest.model.RecordCategory;
import com.santelog.rest.model.Role;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.convert.converter.Converter;
import org.springframework.format.FormatterRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addFormatters(FormatterRegistry registry) {
        registry.addConverter(String.class, Role.class, Role::fromValue);
        registry.addConverter(String.class, RecordCategory.class, RecordCategory::fromValue);
        registry.addConverter(String.class, CalendarEntryType.class, CalendarEntryType::fromValue);
    }
}
