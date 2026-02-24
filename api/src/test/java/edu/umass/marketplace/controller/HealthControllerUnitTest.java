package edu.umass.marketplace.controller;

import edu.umass.marketplace.marketplace.controller.HealthController;
import org.junit.jupiter.api.Test;

import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;

class HealthControllerUnitTest {

    @Test
    void healthReturnsOkStatus() {
        HealthController controller = new HealthController();
        Map<String, String> result = controller.health();

        assertThat(result).containsEntry("status", "ok");
    }
}
