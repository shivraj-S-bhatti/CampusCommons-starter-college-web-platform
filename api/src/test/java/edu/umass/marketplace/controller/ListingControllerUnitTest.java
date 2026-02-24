package edu.umass.marketplace.controller;

import edu.umass.marketplace.marketplace.controller.ListingController;
import edu.umass.marketplace.marketplace.dto.CreateListingRequest;
import edu.umass.marketplace.marketplace.response.ListingResponse;
import edu.umass.marketplace.marketplace.service.ListingService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.math.BigDecimal;
import java.security.Principal;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ListingControllerUnitTest {

    @Mock
    private ListingService listingService;

    private ListingController controller;

    @BeforeEach
    void setUp() {
        controller = new ListingController(listingService);
    }

    @Test
    void getListingsDelegatesWithStarterFilters() {
        ListingResponse response = ListingResponse.builder()
                .id(UUID.randomUUID())
                .title("Desk")
                .description("Solid wood")
                .price(new BigDecimal("45.00"))
                .category("Furniture")
                .status("ACTIVE")
                .createdAt(OffsetDateTime.now())
                .build();
        Page<ListingResponse> page = new PageImpl<>(List.of(response));

        when(listingService.getListings(eq("desk"), eq("Furniture"), eq(null), eq(null), eq(null), eq(null), eq(0), eq(20)))
                .thenReturn(page);

        Page<ListingResponse> result = controller.getListings(0, 20, "desk", "Furniture");

        assertThat(result.getContent()).hasSize(1);
        verify(listingService).getListings("desk", "Furniture", null, null, null, null, 0, 20);
    }

    @Test
    void createListingReturnsCreated() {
        CreateListingRequest request = new CreateListingRequest();
        request.setTitle("Bike");
        request.setPrice(new BigDecimal("120.00"));

        ListingResponse response = ListingResponse.builder()
                .id(UUID.randomUUID())
                .title("Bike")
                .price(new BigDecimal("120.00"))
                .status("ACTIVE")
                .createdAt(OffsetDateTime.now())
                .build();

        Principal principal = mock(Principal.class);
        when(listingService.createListing(request, principal)).thenReturn(response);

        ResponseEntity<ListingResponse> created = controller.createListing(request, principal);

        assertThat(created.getStatusCode()).isEqualTo(HttpStatus.CREATED);
        assertThat(created.getBody()).isNotNull();
        assertThat(created.getBody().getTitle()).isEqualTo("Bike");
    }

    @Test
    void deleteListingReturnsNoContent() {
        UUID id = UUID.randomUUID();
        Principal principal = mock(Principal.class);

        ResponseEntity<Void> result = controller.deleteListing(id, principal);

        assertThat(result.getStatusCode()).isEqualTo(HttpStatus.NO_CONTENT);
        verify(listingService).deleteListing(id, principal);
    }
}
