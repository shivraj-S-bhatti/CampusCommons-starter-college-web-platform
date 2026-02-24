package edu.umass.marketplace.marketplace.controller;

import edu.umass.marketplace.marketplace.dto.CreateListingRequest;
import edu.umass.marketplace.marketplace.response.ListingResponse;
import edu.umass.marketplace.marketplace.service.ListingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/api/listings")
@RequiredArgsConstructor
public class ListingController {

    private final ListingService listingService;

    @GetMapping
    public Page<ListingResponse> getListings(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(required = false) String q,
            @RequestParam(required = false) String category
    ) {
        return listingService.getListings(q, category, null, null, null, null, page, size);
    }

    @GetMapping("/{id}")
    public ListingResponse getListingById(@PathVariable UUID id) {
        return listingService.getListingById(id);
    }

    @PostMapping
    public ResponseEntity<ListingResponse> createListing(@Valid @RequestBody CreateListingRequest request, java.security.Principal principal) {
        ListingResponse listing = listingService.createListing(request, principal);
        return ResponseEntity.status(HttpStatus.CREATED).body(listing);
    }

    @PutMapping("/{id}")
    public ListingResponse updateListing(@PathVariable UUID id, @Valid @RequestBody CreateListingRequest request,
                                         java.security.Principal principal) {
        return listingService.updateListing(id, request, principal);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteListing(@PathVariable UUID id, java.security.Principal principal) {
        listingService.deleteListing(id, principal);
        return ResponseEntity.noContent().build();
    }
}
