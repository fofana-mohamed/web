package com.santelog.data.seed;

import com.santelog.data.entity.*;
import com.santelog.data.repository.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Map;

@Component
public class DataSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    private final UserRepository userRepository;
    private final PatientRepository patientRepository;
    private final AppointmentRepository appointmentRepository;
    private final PrescriptionRepository prescriptionRepository;
    private final MedicalRecordRepository medicalRecordRepository;
    private final ClinicalNoteRepository clinicalNoteRepository;
    private final MessageThreadRepository messageThreadRepository;
    private final MessageRepository messageRepository;
    private final CheckInRepository checkInRepository;
    private final InvoiceRepository invoiceRepository;

    public DataSeeder(UserRepository userRepository,
                      PatientRepository patientRepository,
                      AppointmentRepository appointmentRepository,
                      PrescriptionRepository prescriptionRepository,
                      MedicalRecordRepository medicalRecordRepository,
                      ClinicalNoteRepository clinicalNoteRepository,
                      MessageThreadRepository messageThreadRepository,
                      MessageRepository messageRepository,
                      CheckInRepository checkInRepository,
                      InvoiceRepository invoiceRepository) {
        this.userRepository = userRepository;
        this.patientRepository = patientRepository;
        this.appointmentRepository = appointmentRepository;
        this.prescriptionRepository = prescriptionRepository;
        this.medicalRecordRepository = medicalRecordRepository;
        this.clinicalNoteRepository = clinicalNoteRepository;
        this.messageThreadRepository = messageThreadRepository;
        this.messageRepository = messageRepository;
        this.checkInRepository = checkInRepository;
        this.invoiceRepository = invoiceRepository;
    }

    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) {
            log.info("Database already seeded, skipping.");
            return;
        }

        log.info("Seeding database with initial data...");

        seedUsers();
        seedPatients();
        seedAppointments();
        seedPrescriptions();
        seedMedicalRecords();
        seedClinicalNotes();
        seedMessageThreads();
        seedMessages();
        seedCheckIns();
        seedInvoices();

        log.info("Database seeding complete.");
    }

    private void seedUsers() {
        userRepository.saveAll(List.of(
            createUser("usr-p1", "Sarah", "Johnson", "sarah.johnson@email.com", "patient", "(555) 123-4567", null, null, null),
            createUser("usr-p2", "Michael", "Chen", "michael.chen@email.com", "patient", "(555) 234-5678", null, null, null),
            createUser("usr-p3", "Emily", "Davis", "emily.davis@email.com", "patient", "(555) 345-6789", null, null, null),
            createUser("usr-d1", "James", "Wilson", "j.wilson@santelog.com", "doctor", "(555) 901-0001", "Internal Medicine", "Primary Care", "1234567890"),
            createUser("usr-d2", "Maria", "Garcia", "m.garcia@santelog.com", "doctor", "(555) 901-0002", "Cardiology", "Cardiology", "0987654321"),
            createUser("usr-f1", "Lisa", "Thompson", "l.thompson@santelog.com", "frontdesk", "(555) 901-0010", null, "Main Reception", null),
            createUser("usr-f2", "Robert", "Brown", "r.brown@santelog.com", "frontdesk", "(555) 901-0011", null, "Main Reception", null)
        ));
        log.info("Seeded {} users", userRepository.count());
    }

    private UserEntity createUser(String id, String firstName, String lastName, String email,
                                  String role, String phone, String specialty, String department, String npi) {
        var user = new UserEntity();
        user.setId(id);
        user.setFirstName(firstName);
        user.setLastName(lastName);
        user.setEmail(email);
        user.setRole(role);
        user.setPhone(phone);
        user.setSpecialty(specialty);
        user.setDepartment(department);
        user.setNpi(npi);
        return user;
    }

    private void seedPatients() {
        var pat1 = new PatientEntity();
        pat1.setId("pat-1");
        pat1.setUserId("usr-p1");
        pat1.setFirstName("Sarah");
        pat1.setLastName("Johnson");
        pat1.setDateOfBirth("1985-03-15");
        pat1.setGender("Female");
        pat1.setPhone("(555) 123-4567");
        pat1.setEmail("sarah.johnson@email.com");
        pat1.setAddress(new Address("123 Oak Street", "Springfield", "IL", "62701"));
        pat1.setEmergencyContact(new EmergencyContact("Tom Johnson", "Spouse", "(555) 123-9999"));
        pat1.setInsurance(new Insurance("BlueCross BlueShield", "PPO Gold", "BCB-9876543", "GRP-112233"));
        pat1.setPrimaryDoctorId("usr-d1");
        pat1.setBloodType("A+");
        pat1.setAllergies(List.of("Penicillin", "Latex"));
        pat1.setConditions(List.of("Hypertension", "Asthma"));
        pat1.setRegisteredDate("2020-01-10");

        var pat2 = new PatientEntity();
        pat2.setId("pat-2");
        pat2.setUserId("usr-p2");
        pat2.setFirstName("Michael");
        pat2.setLastName("Chen");
        pat2.setDateOfBirth("1978-07-22");
        pat2.setGender("Male");
        pat2.setPhone("(555) 234-5678");
        pat2.setEmail("michael.chen@email.com");
        pat2.setAddress(new Address("456 Maple Ave", "Springfield", "IL", "62702"));
        pat2.setEmergencyContact(new EmergencyContact("Wei Chen", "Sibling", "(555) 234-9999"));
        pat2.setInsurance(new Insurance("Aetna", "HMO Standard", "AET-1234567", "GRP-445566"));
        pat2.setPrimaryDoctorId("usr-d1");
        pat2.setBloodType("O+");
        pat2.setAllergies(List.of("Sulfa drugs"));
        pat2.setConditions(List.of("Type 2 Diabetes", "High Cholesterol"));
        pat2.setRegisteredDate("2019-06-20");

        var pat3 = new PatientEntity();
        pat3.setId("pat-3");
        pat3.setUserId("usr-p3");
        pat3.setFirstName("Emily");
        pat3.setLastName("Davis");
        pat3.setDateOfBirth("1992-11-08");
        pat3.setGender("Female");
        pat3.setPhone("(555) 345-6789");
        pat3.setEmail("emily.davis@email.com");
        pat3.setAddress(new Address("789 Pine Rd", "Springfield", "IL", "62703"));
        pat3.setEmergencyContact(new EmergencyContact("Karen Davis", "Mother", "(555) 345-9999"));
        pat3.setInsurance(new Insurance("UnitedHealth", "PPO Silver", "UH-7654321", "GRP-778899"));
        pat3.setPrimaryDoctorId("usr-d2");
        pat3.setBloodType("B-");
        pat3.setAllergies(List.of());
        pat3.setConditions(List.of("Anxiety"));
        pat3.setRegisteredDate("2021-03-05");

        patientRepository.saveAll(List.of(pat1, pat2, pat3));
        log.info("Seeded {} patients", patientRepository.count());
    }

    private void seedAppointments() {
        appointmentRepository.saveAll(List.of(
            createAppointment("apt-1", "pat-1", "usr-d1", "2026-03-02", "09:00", "09:30", "Follow-up", "scheduled", "Blood pressure follow-up", null, "Room 201"),
            createAppointment("apt-2", "pat-2", "usr-d1", "2026-03-02", "10:00", "10:30", "Annual Physical", "checked-in", "Annual wellness exam", null, "Room 203"),
            createAppointment("apt-3", "pat-3", "usr-d2", "2026-03-02", "11:00", "11:30", "New Patient", "scheduled", "Cardiology consultation", null, "Room 105"),
            createAppointment("apt-4", "pat-1", "usr-d1", "2026-02-20", "14:00", "14:30", "Follow-up", "completed", "Medication review", "Adjusted Lisinopril dosage. Patient tolerated well.", "Room 201"),
            createAppointment("apt-5", "pat-2", "usr-d1", "2026-02-15", "09:30", "10:00", "Lab Review", "completed", "Review HbA1c results", "HbA1c improved to 6.8%. Continue current regimen.", "Room 201"),
            createAppointment("apt-6", "pat-1", "usr-d2", "2026-03-05", "13:00", "13:30", "Specialist Referral", "scheduled", "Cardiac screening", null, "Room 105"),
            createAppointment("apt-7", "pat-3", "usr-d2", "2026-01-28", "10:00", "10:30", "Follow-up", "completed", "Anxiety management check-in", "Patient doing well on current medication.", "Room 105"),
            createAppointment("apt-8", "pat-2", "usr-d1", "2026-03-10", "11:00", "11:30", "Follow-up", "scheduled", "Diabetes management follow-up", null, "Room 201"),
            createAppointment("apt-9", "pat-1", "usr-d2", "2026-02-10", "15:00", "15:30", "New Patient", "no-show", "Dermatology consultation", null, "Room 105"),
            createAppointment("apt-10", "pat-2", "usr-d1", "2026-01-20", "10:00", "10:30", "Follow-up", "no-show", "Follow-up visit", null, "Room 201")
        ));
        log.info("Seeded {} appointments", appointmentRepository.count());
    }

    private AppointmentEntity createAppointment(String id, String patientId, String doctorId, String date,
                                                 String start, String end, String type, String status,
                                                 String reason, String notes, String location) {
        var apt = new AppointmentEntity();
        apt.setId(id);
        apt.setPatientId(patientId);
        apt.setDoctorId(doctorId);
        apt.setDate(date);
        apt.setTime(new TimeSlot(start, end));
        apt.setType(type);
        apt.setStatus(status);
        apt.setReason(reason);
        apt.setNotes(notes);
        apt.setLocation(location);
        return apt;
    }

    private void seedPrescriptions() {
        prescriptionRepository.saveAll(List.of(
            createPrescription("rx-1", "pat-1", "usr-d1", "Lisinopril", "10mg", "Once daily", "2025-06-01", "2026-06-01", 3, "active", "CVS Pharmacy - Springfield", "Take one tablet by mouth every morning with food."),
            createPrescription("rx-2", "pat-1", "usr-d1", "Albuterol Inhaler", "90mcg", "As needed", "2025-09-15", "2026-09-15", 5, "active", "CVS Pharmacy - Springfield", "Inhale 1-2 puffs every 4-6 hours as needed for shortness of breath."),
            createPrescription("rx-3", "pat-2", "usr-d1", "Metformin", "500mg", "Twice daily", "2025-01-15", "2026-01-15", 0, "refill-requested", "Walgreens - Springfield", "Take one tablet with breakfast and one with dinner."),
            createPrescription("rx-4", "pat-2", "usr-d1", "Atorvastatin", "20mg", "Once daily at bedtime", "2025-03-10", "2026-03-10", 2, "active", "Walgreens - Springfield", "Take one tablet at bedtime."),
            createPrescription("rx-5", "pat-3", "usr-d2", "Sertraline", "50mg", "Once daily", "2025-08-20", "2026-08-20", 4, "active", "Rite Aid - Springfield", "Take one tablet in the morning with or without food."),
            createPrescription("rx-6", "pat-1", "usr-d1", "Amlodipine", "5mg", "Once daily", "2024-12-01", "2025-12-01", 0, "expired", "CVS Pharmacy - Springfield", "Take one tablet daily.")
        ));
        log.info("Seeded {} prescriptions", prescriptionRepository.count());
    }

    private PrescriptionEntity createPrescription(String id, String patientId, String doctorId, String medication,
                                                   String dosage, String frequency, String startDate, String endDate,
                                                   int refills, String status, String pharmacy, String instructions) {
        var rx = new PrescriptionEntity();
        rx.setId(id);
        rx.setPatientId(patientId);
        rx.setDoctorId(doctorId);
        rx.setMedication(medication);
        rx.setDosage(dosage);
        rx.setFrequency(frequency);
        rx.setStartDate(startDate);
        rx.setEndDate(endDate);
        rx.setRefillsRemaining(refills);
        rx.setStatus(status);
        rx.setPharmacy(pharmacy);
        rx.setInstructions(instructions);
        return rx;
    }

    private void seedMedicalRecords() {
        medicalRecordRepository.saveAll(List.of(
            createMedicalRecord("rec-1", "pat-1", "lab-results", "Complete Blood Count (CBC)", "2026-02-20", "Dr. James Wilson",
                "All values within normal range.", Map.of("WBC", "6.5 K/uL", "RBC", "4.8 M/uL", "Hemoglobin", "14.2 g/dL", "Platelets", "250 K/uL")),
            createMedicalRecord("rec-2", "pat-1", "lab-results", "Lipid Panel", "2026-02-20", "Dr. James Wilson",
                "LDL slightly elevated. HDL within normal range.", Map.of("Total Cholesterol", "215 mg/dL", "LDL", "140 mg/dL", "HDL", "55 mg/dL", "Triglycerides", "150 mg/dL")),
            createMedicalRecord("rec-3", "pat-1", "vitals", "Vital Signs", "2026-02-20", "Dr. James Wilson",
                "Blood pressure slightly elevated.", Map.of("Blood Pressure", "138/88 mmHg", "Heart Rate", "72 bpm", "Temperature", "98.6\u00B0F", "Weight", "155 lbs", "Height", "5'6\"")),
            createMedicalRecord("rec-4", "pat-1", "immunizations", "Influenza Vaccine", "2025-10-15", "Dr. James Wilson",
                "Annual flu shot administered.", Map.of("Vaccine", "Fluzone Quadrivalent", "Lot", "FL-2025-1234", "Site", "Left deltoid")),
            createMedicalRecord("rec-5", "pat-1", "allergies", "Allergy Assessment", "2020-01-10", "Dr. James Wilson",
                "Known allergies documented.", Map.of("Penicillin", "Hives, moderate severity", "Latex", "Contact dermatitis, mild severity")),
            createMedicalRecord("rec-6", "pat-2", "lab-results", "HbA1c Test", "2026-02-15", "Dr. James Wilson",
                "HbA1c improved from previous reading.", Map.of("HbA1c", "6.8%", "Previous HbA1c", "7.2%", "Fasting Glucose", "118 mg/dL")),
            createMedicalRecord("rec-7", "pat-2", "vitals", "Vital Signs", "2026-02-15", "Dr. James Wilson",
                "All vitals within acceptable range.", Map.of("Blood Pressure", "126/82 mmHg", "Heart Rate", "78 bpm", "Temperature", "98.4\u00B0F", "Weight", "185 lbs", "Height", "5'10\"")),
            createMedicalRecord("rec-8", "pat-3", "lab-results", "Comprehensive Metabolic Panel", "2026-01-28", "Dr. Maria Garcia",
                "All values normal.", Map.of("Glucose", "92 mg/dL", "BUN", "15 mg/dL", "Creatinine", "0.9 mg/dL", "Sodium", "140 mEq/L", "Potassium", "4.2 mEq/L")),
            createMedicalRecord("rec-9", "pat-2", "imaging", "Chest X-Ray", "2026-01-10", "Dr. James Wilson",
                "No acute cardiopulmonary findings.", Map.of("Findings", "Clear lung fields bilaterally", "Heart", "Normal size and contour", "Impression", "Normal chest radiograph")),
            createMedicalRecord("rec-10", "pat-3", "vitals", "Vital Signs", "2026-01-28", "Dr. Maria Garcia",
                "All vitals normal.", Map.of("Blood Pressure", "118/76 mmHg", "Heart Rate", "68 bpm", "Temperature", "98.7\u00B0F", "Weight", "135 lbs", "Height", "5'4\""))
        ));
        log.info("Seeded {} medical records", medicalRecordRepository.count());
    }

    private MedicalRecordEntity createMedicalRecord(String id, String patientId, String category, String title,
                                                     String date, String provider, String summary, Map<String, String> details) {
        var rec = new MedicalRecordEntity();
        rec.setId(id);
        rec.setPatientId(patientId);
        rec.setCategory(category);
        rec.setTitle(title);
        rec.setDate(date);
        rec.setProvider(provider);
        rec.setSummary(summary);
        rec.setDetails(details);
        return rec;
    }

    private void seedClinicalNotes() {
        var cn1 = new ClinicalNoteEntity();
        cn1.setId("cn-1");
        cn1.setPatientId("pat-1");
        cn1.setDoctorId("usr-d1");
        cn1.setAppointmentId("apt-4");
        cn1.setDate("2026-02-20");
        cn1.setType("soap");
        cn1.setTitle("Medication Review - Hypertension");
        cn1.setContent(new SoapContent(
            "Patient reports occasional dizziness in the mornings after taking Lisinopril on empty stomach. No headaches, chest pain, or visual changes. Adherent to medication otherwise.",
            "BP 138/88 mmHg. HR 72 bpm. No edema. Lungs clear. Heart regular rate and rhythm.",
            "Hypertension, currently suboptimally controlled. Likely orthostatic component contributing to dizziness.",
            "Advised taking Lisinopril with breakfast. Increase to 20mg if BP not at goal in 2 weeks. Follow up in 2 weeks. Continue home BP monitoring."
        ));
        cn1.setSigned(true);

        var cn2 = new ClinicalNoteEntity();
        cn2.setId("cn-2");
        cn2.setPatientId("pat-2");
        cn2.setDoctorId("usr-d1");
        cn2.setAppointmentId("apt-5");
        cn2.setDate("2026-02-15");
        cn2.setType("soap");
        cn2.setTitle("HbA1c Review - Diabetes Management");
        cn2.setContent(new SoapContent(
            "Patient reports improved dietary adherence. Walking 30 minutes daily. No hypoglycemic episodes. Occasional tingling in feet.",
            "HbA1c 6.8% (down from 7.2%). Fasting glucose 118 mg/dL. BMI 27.2. Foot exam: intact sensation, no ulcers.",
            "Type 2 diabetes mellitus with improving glycemic control. Peripheral neuropathy screening negative.",
            "Continue Metformin 500mg BID. Continue lifestyle modifications. Repeat HbA1c in 3 months. Annual eye exam due."
        ));
        cn2.setSigned(true);

        var cn3 = new ClinicalNoteEntity();
        cn3.setId("cn-3");
        cn3.setPatientId("pat-3");
        cn3.setDoctorId("usr-d2");
        cn3.setAppointmentId("apt-7");
        cn3.setDate("2026-01-28");
        cn3.setType("soap");
        cn3.setTitle("Anxiety Management Follow-up");
        cn3.setContent(new SoapContent(
            "Patient reports feeling significantly better since starting Sertraline. Sleep improved. Occasional mild anxiety in social situations but manageable. No side effects.",
            "GAD-7 score: 6 (mild, down from 14). PHQ-9 score: 4 (minimal). Vital signs within normal limits.",
            "Generalized anxiety disorder, well-controlled on current medication.",
            "Continue Sertraline 50mg daily. Continue therapy sessions. Follow up in 3 months or sooner if symptoms worsen."
        ));
        cn3.setSigned(true);

        var cn4 = new ClinicalNoteEntity();
        cn4.setId("cn-4");
        cn4.setPatientId("pat-1");
        cn4.setDoctorId("usr-d1");
        cn4.setAppointmentId(null);
        cn4.setDate("2026-01-05");
        cn4.setType("soap");
        cn4.setTitle("Annual Physical Exam");
        cn4.setContent(new SoapContent(
            "Patient presents for annual physical. No new complaints. Asthma well-controlled with PRN albuterol. Hypertension managed with Lisinopril.",
            "BP 134/86 mmHg. HR 70 bpm. BMI 25.1. Lungs clear. Heart RRR. Abdomen soft, non-tender. Skin exam normal.",
            "Hypertension, controlled. Asthma, well-controlled. Due for routine labs and immunizations.",
            "Order CBC, CMP, lipid panel. Flu vaccine administered. Continue current medications. Follow up for lab review."
        ));
        cn4.setSigned(true);

        clinicalNoteRepository.saveAll(List.of(cn1, cn2, cn3, cn4));
        log.info("Seeded {} clinical notes", clinicalNoteRepository.count());
    }

    private void seedMessageThreads() {
        var thr1 = new MessageThreadEntity();
        thr1.setId("thr-1");
        thr1.setParticipantIds(List.of("usr-p1", "usr-d1"));
        thr1.setSubject("Blood Pressure Medication Question");
        thr1.setLastMessage("Thank you, Dr. Wilson. I will adjust accordingly.");
        thr1.setLastMessageTime("2026-03-01T14:30:00");
        thr1.setUnreadCount(0);

        var thr2 = new MessageThreadEntity();
        thr2.setId("thr-2");
        thr2.setParticipantIds(List.of("usr-p2", "usr-d1"));
        thr2.setSubject("Lab Results Available");
        thr2.setLastMessage("Your latest HbA1c results are in. Let me know if you have questions.");
        thr2.setLastMessageTime("2026-03-01T10:15:00");
        thr2.setUnreadCount(1);

        var thr3 = new MessageThreadEntity();
        thr3.setId("thr-3");
        thr3.setParticipantIds(List.of("usr-p3", "usr-d2"));
        thr3.setSubject("Appointment Preparation");
        thr3.setLastMessage("Please fast for 12 hours before your appointment.");
        thr3.setLastMessageTime("2026-02-28T16:00:00");
        thr3.setUnreadCount(1);

        var thr4 = new MessageThreadEntity();
        thr4.setId("thr-4");
        thr4.setParticipantIds(List.of("usr-p1", "usr-d2"));
        thr4.setSubject("Referral Confirmation");
        thr4.setLastMessage("Your cardiology referral has been approved.");
        thr4.setLastMessageTime("2026-02-27T09:00:00");
        thr4.setUnreadCount(0);

        messageThreadRepository.saveAll(List.of(thr1, thr2, thr3, thr4));
        log.info("Seeded {} message threads", messageThreadRepository.count());
    }

    private void seedMessages() {
        messageRepository.saveAll(List.of(
            createMessage("msg-1", "thr-1", "usr-p1", "usr-d1", "Dr. Wilson, I have been experiencing some dizziness after taking my blood pressure medication in the morning. Should I be concerned?", "2026-03-01T10:00:00", "read"),
            createMessage("msg-2", "thr-1", "usr-d1", "usr-p1", "Sarah, dizziness can be a side effect. Try taking it with food and monitor your BP at home. If it persists, we can adjust the dosage at your next visit.", "2026-03-01T12:15:00", "read"),
            createMessage("msg-3", "thr-1", "usr-p1", "usr-d1", "Thank you, Dr. Wilson. I will adjust accordingly.", "2026-03-01T14:30:00", "read"),
            createMessage("msg-4", "thr-2", "usr-d1", "usr-p2", "Your latest HbA1c results are in. Let me know if you have questions.", "2026-03-01T10:15:00", "delivered"),
            createMessage("msg-5", "thr-3", "usr-d2", "usr-p3", "Please fast for 12 hours before your appointment.", "2026-02-28T16:00:00", "delivered"),
            createMessage("msg-6", "thr-4", "usr-d2", "usr-p1", "Your cardiology referral has been approved. You can schedule your visit at your convenience.", "2026-02-27T09:00:00", "read"),
            createMessage("msg-7", "thr-4", "usr-p1", "usr-d2", "Thank you, Dr. Garcia. I already have an appointment on March 5th.", "2026-02-27T11:30:00", "read")
        ));
        log.info("Seeded {} messages", messageRepository.count());
    }

    private MessageEntity createMessage(String id, String threadId, String senderId, String receiverId,
                                         String content, String timestamp, String status) {
        var msg = new MessageEntity();
        msg.setId(id);
        msg.setThreadId(threadId);
        msg.setSenderId(senderId);
        msg.setReceiverId(receiverId);
        msg.setContent(content);
        msg.setTimestamp(timestamp);
        msg.setStatus(status);
        return msg;
    }

    private void seedCheckIns() {
        var ci1 = new CheckInEntity();
        ci1.setId("ci-1");
        ci1.setAppointmentId("apt-1");
        ci1.setPatientId("pat-1");
        ci1.setStatus("waiting");

        var ci2 = new CheckInEntity();
        ci2.setId("ci-2");
        ci2.setAppointmentId("apt-2");
        ci2.setPatientId("pat-2");
        ci2.setStatus("checked-in");
        ci2.setArrivalTime("2026-03-02T09:45:00");
        ci2.setCheckInTime("2026-03-02T09:50:00");
        ci2.setRoomNumber("203");
        ci2.setNotes("Insurance card on file verified.");

        var ci3 = new CheckInEntity();
        ci3.setId("ci-3");
        ci3.setAppointmentId("apt-3");
        ci3.setPatientId("pat-3");
        ci3.setStatus("waiting");
        ci3.setNotes("New patient — needs intake forms.");

        checkInRepository.saveAll(List.of(ci1, ci2, ci3));
        log.info("Seeded {} check-ins", checkInRepository.count());
    }

    private void seedInvoices() {
        invoiceRepository.saveAll(List.of(
            createInvoice("inv-1", "pat-1", "apt-4", "service", "Follow-up Visit - Medication Review", "2026-02-20", 150, "paid", "2026-02-20", "Credit Card"),
            createInvoice("inv-2", "pat-2", "apt-5", "service", "Lab Review - HbA1c Results", "2026-02-15", 200, "paid", "2026-02-16", "Insurance"),
            createInvoice("inv-3", "pat-3", "apt-7", "service", "Follow-up Visit - Anxiety Management", "2026-01-28", 175, "overdue", null, null),
            createInvoice("inv-4", "pat-1", "apt-9", "no-show-penalty", "No-Show Penalty - Dermatology Consultation", "2026-02-10", 50, "pending", null, null),
            createInvoice("inv-5", "pat-2", "apt-10", "no-show-penalty", "No-Show Penalty - Follow-up Visit", "2026-01-20", 50, "overdue", null, null),
            createInvoice("inv-6", "pat-1", "apt-1", "service", "Follow-up Visit - Blood Pressure", "2026-03-02", 150, "pending", null, null)
        ));
        log.info("Seeded {} invoices", invoiceRepository.count());
    }

    private InvoiceEntity createInvoice(String id, String patientId, String appointmentId, String type,
                                         String description, String date, double amount, String status,
                                         String paidDate, String paymentMethod) {
        var inv = new InvoiceEntity();
        inv.setId(id);
        inv.setPatientId(patientId);
        inv.setAppointmentId(appointmentId);
        inv.setType(type);
        inv.setDescription(description);
        inv.setDate(date);
        inv.setAmount(amount);
        inv.setStatus(status);
        inv.setPaidDate(paidDate);
        inv.setPaymentMethod(paymentMethod);
        return inv;
    }
}
