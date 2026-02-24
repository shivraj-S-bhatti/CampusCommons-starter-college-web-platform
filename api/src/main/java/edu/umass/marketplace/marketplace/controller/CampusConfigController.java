package edu.umass.marketplace.marketplace.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Arrays;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/campus")
public class CampusConfigController {

    @Value("${app.campus-name:CampusCommons}")
    private String campusName;

    @Value("${app.allowed-email-domains:example.edu}")
    private String allowedDomains;

    @Value("${app.brand-color:#ac312e}")
    private String brandColor;

    @Value("${app.support-email:support@example.edu}")
    private String supportEmail;

    @Value("${app.auth.allow-dev-bypass:true}")
    private boolean allowDevBypass;

    @Value("${GOOGLE_CLIENT_ID:}")
    private String googleClientId;

    @Value("${GOOGLE_CLIENT_SECRET:}")
    private String googleClientSecret;

    @GetMapping("/config")
    public Map<String, Object> getConfig() {
        List<String> domains = Arrays.stream(allowedDomains.split(","))
            .map(String::trim)
            .filter(v -> !v.isEmpty())
            .toList();

        boolean devBypassActive = allowDevBypass
            && (googleClientId == null || googleClientId.isBlank())
            && (googleClientSecret == null || googleClientSecret.isBlank());

        return Map.of(
            "campusName", campusName,
            "allowedEmailDomains", domains,
            "brandColor", brandColor,
            "supportEmail", supportEmail,
            "devBypassActive", devBypassActive
        );
    }
}
