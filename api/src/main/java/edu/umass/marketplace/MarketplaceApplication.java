package edu.umass.marketplace;

// Spring Boot application entry point for CampusCommons Starter API.
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication(scanBasePackages = {
    "edu.umass.marketplace.common",
    "edu.umass.marketplace.marketplace"
})
@EnableScheduling
public class MarketplaceApplication {
    public static void main(String[] args) {
        SpringApplication.run(MarketplaceApplication.class, args);
    }
}
