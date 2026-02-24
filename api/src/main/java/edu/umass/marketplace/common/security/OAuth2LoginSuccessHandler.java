package edu.umass.marketplace.common.security;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.List;
import java.util.Locale;
import java.util.UUID;
import java.util.stream.Collectors;

@Component
@RequiredArgsConstructor
public class OAuth2LoginSuccessHandler implements AuthenticationSuccessHandler {

    private final JwtUtil jwtUtil;

    @Value("${app.frontend-url:http://localhost:5173}")
    private String frontendRedirect;

    @Value("${app.allowed-email-domains:example.edu}")
    private String allowedDomainsRaw;

    @Value("${app.auth.allow-dev-bypass:false}")
    private boolean allowDevBypass;

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response, Authentication authentication)
            throws IOException, ServletException {
        Object principal = authentication.getPrincipal();

        if (!(principal instanceof OidcUser oidcUser)) {
            response.sendRedirect(frontendRedirect);
            return;
        }

        String email = (String) oidcUser.getAttributes().get("email");
        String name = (String) oidcUser.getAttributes().get("name");
        String pictureUrl = (String) oidcUser.getAttributes().get("picture");
        UUIDHolder idHolder = UUIDHolder.fromPrincipal(principal);

        if (!allowDevBypass && !isAllowedDomain(email)) {
            String error = URLEncoder.encode(
                "Email domain is not allowed. Update ALLOWED_EMAIL_DOMAINS in server env.",
                StandardCharsets.UTF_8
            );
            response.sendRedirect(frontendRedirect + "/auth/success?error=" + error);
            return;
        }

        String token = jwtUtil.generateToken(idHolder.getId(), email, name);
        String redirect = String.format(
            "%s/auth/success?token=%s&id=%s&email=%s&name=%s&pictureUrl=%s",
            frontendRedirect,
            URLEncoder.encode(token, StandardCharsets.UTF_8),
            URLEncoder.encode(idHolder.getId().toString(), StandardCharsets.UTF_8),
            URLEncoder.encode(email == null ? "" : email, StandardCharsets.UTF_8),
            URLEncoder.encode(name == null ? "" : name, StandardCharsets.UTF_8),
            URLEncoder.encode(pictureUrl == null ? "" : pictureUrl, StandardCharsets.UTF_8)
        );

        response.sendRedirect(redirect);
    }

    private boolean isAllowedDomain(String email) {
        if (email == null || !email.contains("@")) return false;
        String domain = email.substring(email.lastIndexOf('@') + 1).toLowerCase(Locale.ROOT).trim();
        List<String> allowed = Arrays.stream(allowedDomainsRaw.split(","))
            .map(v -> v.trim().toLowerCase(Locale.ROOT))
            .filter(v -> !v.isEmpty())
            .collect(Collectors.toList());
        return allowed.contains(domain);
    }
}

class UUIDHolder {
    private final UUID id;

    private UUIDHolder(UUID id) {
        this.id = id;
    }

    public UUID getId() {
        return id;
    }

    public static UUIDHolder fromPrincipal(Object principal) {
        if (principal instanceof edu.umass.marketplace.common.security.UserPrincipal up) {
            return new UUIDHolder(up.getId());
        }
        try {
            java.lang.reflect.Method m = principal.getClass().getMethod("getId");
            Object val = m.invoke(principal);
            if (val instanceof UUID uuid) return new UUIDHolder(uuid);
        } catch (Exception ignored) {
        }
        return new UUIDHolder(UUID.randomUUID());
    }
}
