package com.legalaid;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Main entry point for the Legal Aid & Rights Awareness Portal.
 * Run with: mvn spring-boot:run
 */
@SpringBootApplication
public class LegalAidPortalApplication {

    public static void main(String[] args) {
        SpringApplication.run(LegalAidPortalApplication.class, args);
    }
}
