package com.santelog.rest.controller;

import com.santelog.rest.api.InvoicesApi;
import com.santelog.rest.data.SantelogData;
import com.santelog.rest.model.GetOutstandingBalance200Response;
import com.santelog.rest.model.Invoice;
import com.santelog.rest.model.PaymentRequest;
import com.santelog.rest.model.PaymentStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.util.List;

@RestController
public class InvoiceController implements InvoicesApi {

    @Override
    public ResponseEntity<List<Invoice>> getInvoicesByPatient(String patientId) {
        var invs = SantelogData.invoices.stream()
            .filter(inv -> inv.getPatientId().equals(patientId))
            .toList();
        return ResponseEntity.ok(invs);
    }

    @Override
    public ResponseEntity<GetOutstandingBalance200Response> getOutstandingBalance(String patientId) {
        double balance = SantelogData.invoices.stream()
            .filter(inv -> inv.getPatientId().equals(patientId) && inv.getStatus() != PaymentStatus.PAID)
            .mapToDouble(Invoice::getAmount)
            .sum();
        return ResponseEntity.ok(new GetOutstandingBalance200Response().balance(balance));
    }

    @Override
    public ResponseEntity<Invoice> payInvoice(String id, PaymentRequest paymentRequest) {
        return SantelogData.invoices.stream()
            .filter(inv -> inv.getId().equals(id))
            .findFirst()
            .map(inv -> {
                inv.setStatus(PaymentStatus.PAID);
                inv.setPaidDate(LocalDate.of(2026, 3, 2));
                inv.setPaymentMethod(paymentRequest.getPaymentMethod());
                return ResponseEntity.ok(inv);
            })
            .orElse(ResponseEntity.notFound().build());
    }
}
