package edu.umass.marketplace.controller;

import edu.umass.marketplace.marketplace.controller.CampusConfigController;
import org.junit.jupiter.api.Test;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.List;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;

class CampusConfigControllerUnitTest {

    @Test
    void returnsConfiguredCampusSettings() {
        CampusConfigController controller = new CampusConfigController();
        ReflectionTestUtils.setField(controller, "campusName", "CampusCommons");
        ReflectionTestUtils.setField(controller, "allowedDomains", "umass.edu,example.edu");
        ReflectionTestUtils.setField(controller, "brandColor", "#ac312e");
        ReflectionTestUtils.setField(controller, "supportEmail", "support@example.edu");
        ReflectionTestUtils.setField(controller, "allowDevBypass", true);
        ReflectionTestUtils.setField(controller, "googleClientId", "");
        ReflectionTestUtils.setField(controller, "googleClientSecret", "");

        Map<String, Object> config = controller.getConfig();

        assertThat(config.get("campusName")).isEqualTo("CampusCommons");
        assertThat(config.get("allowedEmailDomains")).isEqualTo(List.of("umass.edu", "example.edu"));
        assertThat(config.get("brandColor")).isEqualTo("#ac312e");
        assertThat(config.get("supportEmail")).isEqualTo("support@example.edu");
        assertThat(config.get("devBypassActive")).isEqualTo(true);
    }
}
