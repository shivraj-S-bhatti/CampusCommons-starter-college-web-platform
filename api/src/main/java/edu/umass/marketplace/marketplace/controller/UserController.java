package edu.umass.marketplace.marketplace.controller;

import edu.umass.marketplace.common.config.SuperuserConfig;
import edu.umass.marketplace.common.security.DevAuthSupport;
import edu.umass.marketplace.marketplace.model.User;
import edu.umass.marketplace.marketplace.response.UserResponse;
import edu.umass.marketplace.marketplace.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.UUID;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;
    private final SuperuserConfig superuserConfig;
    private final DevAuthSupport devAuthSupport;

    @GetMapping("/{id}")
    public ResponseEntity<UserResponse> getUserById(@PathVariable UUID id) {
        return userService.getUserById(id)
            .map(user -> ResponseEntity.ok(UserResponse.fromEntity(user, superuserConfig.isSuperuser(user.getEmail()))))
            .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/me")
    public ResponseEntity<UserResponse> getCurrentUser(Principal principal) {
        String effectiveEmail = principal != null ? principal.getName() : null;
        if ((effectiveEmail == null || effectiveEmail.isBlank())
            && devAuthSupport.isDevBypassActive()) {
            effectiveEmail = devAuthSupport.getOrCreateDevPrincipal().getEmail();
        }

        if (effectiveEmail == null || effectiveEmail.isBlank()) {
            return ResponseEntity.status(401).build();
        }

        return userService.getUserByEmail(effectiveEmail)
            .map(this::toResponse)
            .orElse(ResponseEntity.notFound().build());
    }

    private ResponseEntity<UserResponse> toResponse(User user) {
        return ResponseEntity.ok(UserResponse.fromEntity(user, superuserConfig.isSuperuser(user.getEmail())));
    }
}
