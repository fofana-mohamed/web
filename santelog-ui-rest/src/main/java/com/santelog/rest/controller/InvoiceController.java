package com.santelog.rest.controller;

import com.santelog.rest.api.InvoicesApi;
import com.santelog.rest.model.GetOutstandingBalance200Response;
import com.santelog.rest.model.Invoice;
import com.santelog.rest.model.PaymentRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class InvoiceController implements InvoicesApi {

    @Override
    public ResponseEntity<List<Invoice>> getInvoicesByPatient(String patientId) {
        // TODO: wire to service layer
        return ResponseEntity.ok(List.of());
    }

    @Override
    public ResponseEntity<GetOutstandingBalance200Response> getOutstandingBalance(String patientId) {
        // TODO: wire to service layer
        return ResponseEntity.ok(new GetOutstandingBalance200Response().balance(0.0));
    }

    @Override
    public ResponseEntity<Invoice> payInvoice(String id, PaymentRequest paymentRequest) {
        // TODO: wire to service layer
        return ResponseEntity.notFound().build();
    }
}
