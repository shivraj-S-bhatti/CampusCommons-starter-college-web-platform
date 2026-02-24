package edu.umass.marketplace.security;

import edu.umass.marketplace.common.security.JwtUtil;
import edu.umass.marketplace.common.security.OAuth2LoginSuccessHandler;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.Map;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class OAuth2LoginSuccessHandlerTest {

    private JwtUtil jwtUtil;
    private OAuth2LoginSuccessHandler handler;

    @BeforeEach
    void setUp() {
        jwtUtil = mock(JwtUtil.class);
        handler = new OAuth2LoginSuccessHandler(jwtUtil);

        ReflectionTestUtils.setField(handler, "frontendRedirect", "http://localhost:5173");
        ReflectionTestUtils.setField(handler, "allowedDomainsRaw", "umass.edu,example.edu");
        ReflectionTestUtils.setField(handler, "allowDevBypass", false);
    }

    @Test
    void allowsConfiguredDomainAndRedirectsWithToken() throws Exception {
        Authentication authentication = mock(Authentication.class);
        OidcUser oidcUser = mock(OidcUser.class);
        when(oidcUser.getAttributes()).thenReturn(Map.of(
                "email", "alice@umass.edu",
                "name", "Alice",
                "picture", "https://images.example/alice.png"
        ));
        when(authentication.getPrincipal()).thenReturn(oidcUser);

        when(jwtUtil.generateToken(any(UUID.class), eq("alice@umass.edu"), eq("Alice"))).thenReturn("jwt-token");

        HttpServletRequest request = mock(HttpServletRequest.class);
        HttpServletResponse response = mock(HttpServletResponse.class);

        handler.onAuthenticationSuccess(request, response, authentication);

        org.mockito.ArgumentCaptor<String> redirectCaptor = org.mockito.ArgumentCaptor.forClass(String.class);
        verify(response).sendRedirect(redirectCaptor.capture());

        String redirect = redirectCaptor.getValue();
        assertThat(redirect).contains("/auth/success?token=");
        assertThat(redirect).contains("alice%40umass.edu");
        assertThat(redirect).contains("name=Alice");
    }

    @Test
    void rejectsNonAllowlistedDomainWithDeterministicError() throws Exception {
        Authentication authentication = mock(Authentication.class);
        OidcUser oidcUser = mock(OidcUser.class);
        when(oidcUser.getAttributes()).thenReturn(Map.of(
                "email", "bob@gmail.com",
                "name", "Bob"
        ));
        when(authentication.getPrincipal()).thenReturn(oidcUser);

        HttpServletRequest request = mock(HttpServletRequest.class);
        HttpServletResponse response = mock(HttpServletResponse.class);

        handler.onAuthenticationSuccess(request, response, authentication);

        org.mockito.ArgumentCaptor<String> redirectCaptor = org.mockito.ArgumentCaptor.forClass(String.class);
        verify(response).sendRedirect(redirectCaptor.capture());

        String redirect = redirectCaptor.getValue();
        assertThat(redirect).contains("/auth/success?error=");
        assertThat(redirect).contains("Email+domain+is+not+allowed");
    }
}
