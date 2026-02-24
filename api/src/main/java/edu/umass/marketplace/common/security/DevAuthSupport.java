package edu.umass.marketplace.common.security;

import edu.umass.marketplace.marketplace.model.User;
import edu.umass.marketplace.marketplace.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class DevAuthSupport {

    private final UserRepository userRepository;

    @Value("${app.auth.allow-dev-bypass:true}")
    private boolean allowDevBypass;

    @Value("${GOOGLE_CLIENT_ID:}")
    private String googleClientId;

    @Value("${GOOGLE_CLIENT_SECRET:}")
    private String googleClientSecret;

    @Value("${app.auth.dev-user-email:dev@campuscommons.local}")
    private String devUserEmail;

    @Value("${app.auth.dev-user-name:CampusCommons Dev User}")
    private String devUserName;

    public boolean isDevBypassActive() {
        return allowDevBypass && isBlank(googleClientId) && isBlank(googleClientSecret);
    }

    public UserPrincipal getOrCreateDevPrincipal() {
        User user = getOrCreateDevUser();
        return new UserPrincipal(user.getId(), user.getEmail(), user.getName(), user.getPictureUrl());
    }

    private User getOrCreateDevUser() {
        if (!isDevBypassActive()) {
            throw new IllegalStateException("Dev bypass is not active.");
        }

        return userRepository.findByEmail(devUserEmail)
            .map(existing -> {
                boolean changed = false;
                if (existing.getName() == null || existing.getName().isBlank()) {
                    existing.setName(devUserName);
                    changed = true;
                }
                return changed ? userRepository.save(existing) : existing;
            })
            .orElseGet(() -> {
                User devUser = new User();
                devUser.setEmail(devUserEmail);
                devUser.setName(devUserName);
                log.warn("Dev auth bypass active: auto-creating local dev user '{}'.", devUserEmail);
                return userRepository.save(devUser);
            });
    }

    private boolean isBlank(String value) {
        return value == null || value.isBlank();
    }
}
