package com.santelog.rest.data;

import com.santelog.rest.model.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.util.*;

public class SantelogData {

    // ──────────────────────────────────────────────
    // USERS
    // ──────────────────────────────────────────────
    public static final List<User> users = new ArrayList<>(List.of(
        new User()
            .id("usr-p1")
            .firstName("Sarah")
            .lastName("Johnson")
            .email("sarah.johnson@email.com")
            .role(Role.PATIENT)
            .phone("(555) 123-4567"),
        new User()
            .id("usr-p2")
            .firstName("Michael")
            .lastName("Chen")
            .email("michael.chen@email.com")
            .role(Role.PATIENT)
            .phone("(555) 234-5678"),
        new User()
            .id("usr-p3")
            .firstName("Emily")
            .lastName("Davis")
            .email("emily.davis@email.com")
            .role(Role.PATIENT)
            .phone("(555) 345-6789"),
        new User()
            .id("usr-d1")
            .firstName("James")
            .lastName("Wilson")
            .email("j.wilson@santelog.com")
            .role(Role.DOCTOR)
            .phone("(555) 901-0001")
            .specialty("Internal Medicine")
            .department("Primary Care")
            .npi("1234567890"),
        new User()
            .id("usr-d2")
            .firstName("Maria")
            .lastName("Garcia")
            .email("m.garcia@santelog.com")
            .role(Role.DOCTOR)
            .phone("(555) 901-0002")
            .specialty("Cardiology")
            .department("Cardiology")
            .npi("0987654321"),
        new User()
            .id("usr-f1")
            .firstName("Lisa")
            .lastName("Thompson")
            .email("l.thompson@santelog.com")
            .role(Role.FRONTDESK)
            .phone("(555) 901-0010")
            .department("Main Reception"),
        new User()
            .id("usr-f2")
            .firstName("Robert")
            .lastName("Brown")
            .email("r.brown@santelog.com")
            .role(Role.FRONTDESK)
            .phone("(555) 901-0011")
            .department("Main Reception")
    ));

    // ──────────────────────────────────────────────
    // PATIENTS
    // ──────────────────────────────────────────────
    public static final List<Patient> patients = new ArrayList<>(List.of(
        new Patient()
            .id("pat-1")
            .userId("usr-p1")
            .firstName("Sarah")
            .lastName("Johnson")
            .dateOfBirth(LocalDate.of(1985, 3, 15))
            .gender("Female")
            .phone("(555) 123-4567")
            .email("sarah.johnson@email.com")
            .address(new Address()
                .street("123 Oak Street")
                .city("Springfield")
                .state("IL")
                .zip("62701"))
            .emergencyContact(new EmergencyContact()
                .name("Tom Johnson")
                .relationship("Spouse")
                .phone("(555) 123-9999"))
            .insurance(new Insurance()
                .provider("BlueCross BlueShield")
                .planName("PPO Gold")
                .memberId("BCB-9876543")
                .groupNumber("GRP-112233"))
            .primaryDoctorId("usr-d1")
            .bloodType("A+")
            .allergies(new ArrayList<>(List.of("Penicillin", "Latex")))
            .conditions(new ArrayList<>(List.of("Hypertension", "Asthma")))
            .registeredDate(LocalDate.of(2020, 1, 10)),
        new Patient()
            .id("pat-2")
            .userId("usr-p2")
            .firstName("Michael")
            .lastName("Chen")
            .dateOfBirth(LocalDate.of(1978, 7, 22))
            .gender("Male")
            .phone("(555) 234-5678")
            .email("michael.chen@email.com")
            .address(new Address()
                .street("456 Maple Ave")
                .city("Springfield")
                .state("IL")
                .zip("62702"))
            .emergencyContact(new EmergencyContact()
                .name("Wei Chen")
                .relationship("Sibling")
                .phone("(555) 234-9999"))
            .insurance(new Insurance()
                .provider("Aetna")
                .planName("HMO Standard")
                .memberId("AET-1234567")
                .groupNumber("GRP-445566"))
            .primaryDoctorId("usr-d1")
            .bloodType("O+")
            .allergies(new ArrayList<>(List.of("Sulfa drugs")))
            .conditions(new ArrayList<>(List.of("Type 2 Diabetes", "High Cholesterol")))
            .registeredDate(LocalDate.of(2019, 6, 20)),
        new Patient()
            .id("pat-3")
            .userId("usr-p3")
            .firstName("Emily")
            .lastName("Davis")
            .dateOfBirth(LocalDate.of(1992, 11, 8))
            .gender("Female")
            .phone("(555) 345-6789")
            .email("emily.davis@email.com")
            .address(new Address()
                .street("789 Pine Rd")
                .city("Springfield")
                .state("IL")
                .zip("62703"))
            .emergencyContact(new EmergencyContact()
                .name("Karen Davis")
                .relationship("Mother")
                .phone("(555) 345-9999"))
            .insurance(new Insurance()
                .provider("UnitedHealth")
                .planName("PPO Silver")
                .memberId("UH-7654321")
                .groupNumber("GRP-778899"))
            .primaryDoctorId("usr-d2")
            .bloodType("B-")
            .allergies(new ArrayList<>())
            .conditions(new ArrayList<>(List.of("Anxiety")))
            .registeredDate(LocalDate.of(2021, 3, 5))
    ));

    // ──────────────────────────────────────────────
    // APPOINTMENTS
    // ──────────────────────────────────────────────
    public static final List<Appointment> appointments = new ArrayList<>(List.of(
        new Appointment()
            .id("apt-1")
            .patientId("pat-1")
            .doctorId("usr-d1")
            .date(LocalDate.of(2026, 3, 2))
            .time(new TimeSlot().start("09:00").end("09:30"))
            .type("Follow-up")
            .status(AppointmentStatus.SCHEDULED)
            .reason("Blood pressure follow-up")
            .location("Room 201"),
        new Appointment()
            .id("apt-2")
            .patientId("pat-2")
            .doctorId("usr-d1")
            .date(LocalDate.of(2026, 3, 2))
            .time(new TimeSlot().start("10:00").end("10:30"))
            .type("Annual Physical")
            .status(AppointmentStatus.CHECKED_IN)
            .reason("Annual wellness exam")
            .location("Room 203"),
        new Appointment()
            .id("apt-3")
            .patientId("pat-3")
            .doctorId("usr-d2")
            .date(LocalDate.of(2026, 3, 2))
            .time(new TimeSlot().start("11:00").end("11:30"))
            .type("New Patient")
            .status(AppointmentStatus.SCHEDULED)
            .reason("Cardiology consultation")
            .location("Room 105"),
        new Appointment()
            .id("apt-4")
            .patientId("pat-1")
            .doctorId("usr-d1")
            .date(LocalDate.of(2026, 2, 20))
            .time(new TimeSlot().start("14:00").end("14:30"))
            .type("Follow-up")
            .status(AppointmentStatus.COMPLETED)
            .reason("Medication review")
            .notes("Adjusted Lisinopril dosage. Patient tolerated well.")
            .location("Room 201"),
        new Appointment()
            .id("apt-5")
            .patientId("pat-2")
            .doctorId("usr-d1")
            .date(LocalDate.of(2026, 2, 15))
            .time(new TimeSlot().start("09:30").end("10:00"))
            .type("Lab Review")
            .status(AppointmentStatus.COMPLETED)
            .reason("Review HbA1c results")
            .notes("HbA1c improved to 6.8%. Continue current regimen.")
            .location("Room 201"),
        new Appointment()
            .id("apt-6")
            .patientId("pat-1")
            .doctorId("usr-d2")
            .date(LocalDate.of(2026, 3, 5))
            .time(new TimeSlot().start("13:00").end("13:30"))
            .type("Specialist Referral")
            .status(AppointmentStatus.SCHEDULED)
            .reason("Cardiac screening")
            .location("Room 105"),
        new Appointment()
            .id("apt-7")
            .patientId("pat-3")
            .doctorId("usr-d2")
            .date(LocalDate.of(2026, 1, 28))
            .time(new TimeSlot().start("10:00").end("10:30"))
            .type("Follow-up")
            .status(AppointmentStatus.COMPLETED)
            .reason("Anxiety management check-in")
            .notes("Patient doing well on current medication.")
            .location("Room 105"),
        new Appointment()
            .id("apt-8")
            .patientId("pat-2")
            .doctorId("usr-d1")
            .date(LocalDate.of(2026, 3, 10))
            .time(new TimeSlot().start("11:00").end("11:30"))
            .type("Follow-up")
            .status(AppointmentStatus.SCHEDULED)
            .reason("Diabetes management follow-up")
            .location("Room 201"),
        new Appointment()
            .id("apt-9")
            .patientId("pat-1")
            .doctorId("usr-d2")
            .date(LocalDate.of(2026, 2, 10))
            .time(new TimeSlot().start("15:00").end("15:30"))
            .type("New Patient")
            .status(AppointmentStatus.NO_SHOW)
            .reason("Dermatology consultation")
            .location("Room 105"),
        new Appointment()
            .id("apt-10")
            .patientId("pat-2")
            .doctorId("usr-d1")
            .date(LocalDate.of(2026, 1, 20))
            .time(new TimeSlot().start("10:00").end("10:30"))
            .type("Follow-up")
            .status(AppointmentStatus.NO_SHOW)
            .reason("Follow-up visit")
            .location("Room 201")
    ));

    // ──────────────────────────────────────────────
    // PRESCRIPTIONS
    // ──────────────────────────────────────────────
    public static final List<Prescription> prescriptions = new ArrayList<>(List.of(
        new Prescription()
            .id("rx-1")
            .patientId("pat-1")
            .doctorId("usr-d1")
            .medication("Lisinopril")
            .dosage("10mg")
            .frequency("Once daily")
            .startDate(LocalDate.of(2025, 6, 1))
            .endDate(LocalDate.of(2026, 6, 1))
            .refillsRemaining(3)
            .status(PrescriptionStatus.ACTIVE)
            .pharmacy("CVS Pharmacy - Springfield")
            .instructions("Take one tablet by mouth every morning with food."),
        new Prescription()
            .id("rx-2")
            .patientId("pat-1")
            .doctorId("usr-d1")
            .medication("Albuterol Inhaler")
            .dosage("90mcg")
            .frequency("As needed")
            .startDate(LocalDate.of(2025, 9, 15))
            .endDate(LocalDate.of(2026, 9, 15))
            .refillsRemaining(5)
            .status(PrescriptionStatus.ACTIVE)
            .pharmacy("CVS Pharmacy - Springfield")
            .instructions("Inhale 1-2 puffs every 4-6 hours as needed for shortness of breath."),
        new Prescription()
            .id("rx-3")
            .patientId("pat-2")
            .doctorId("usr-d1")
            .medication("Metformin")
            .dosage("500mg")
            .frequency("Twice daily")
            .startDate(LocalDate.of(2025, 1, 15))
            .endDate(LocalDate.of(2026, 1, 15))
            .refillsRemaining(0)
            .status(PrescriptionStatus.REFILL_REQUESTED)
            .pharmacy("Walgreens - Springfield")
            .instructions("Take one tablet with breakfast and one with dinner."),
        new Prescription()
            .id("rx-4")
            .patientId("pat-2")
            .doctorId("usr-d1")
            .medication("Atorvastatin")
            .dosage("20mg")
            .frequency("Once daily at bedtime")
            .startDate(LocalDate.of(2025, 3, 10))
            .endDate(LocalDate.of(2026, 3, 10))
            .refillsRemaining(2)
            .status(PrescriptionStatus.ACTIVE)
            .pharmacy("Walgreens - Springfield")
            .instructions("Take one tablet at bedtime."),
        new Prescription()
            .id("rx-5")
            .patientId("pat-3")
            .doctorId("usr-d2")
            .medication("Sertraline")
            .dosage("50mg")
            .frequency("Once daily")
            .startDate(LocalDate.of(2025, 8, 20))
            .endDate(LocalDate.of(2026, 8, 20))
            .refillsRemaining(4)
            .status(PrescriptionStatus.ACTIVE)
            .pharmacy("Rite Aid - Springfield")
            .instructions("Take one tablet in the morning with or without food."),
        new Prescription()
            .id("rx-6")
            .patientId("pat-1")
            .doctorId("usr-d1")
            .medication("Amlodipine")
            .dosage("5mg")
            .frequency("Once daily")
            .startDate(LocalDate.of(2024, 12, 1))
            .endDate(LocalDate.of(2025, 12, 1))
            .refillsRemaining(0)
            .status(PrescriptionStatus.EXPIRED)
            .pharmacy("CVS Pharmacy - Springfield")
            .instructions("Take one tablet daily.")
    ));

    // ──────────────────────────────────────────────
    // MEDICAL RECORDS
    // ──────────────────────────────────────────────
    public static final List<MedicalRecord> medicalRecords = new ArrayList<>(List.of(
        new MedicalRecord()
            .id("rec-1")
            .patientId("pat-1")
            .category(RecordCategory.LAB_RESULTS)
            .title("Complete Blood Count (CBC)")
            .date(LocalDate.of(2026, 2, 20))
            .provider("Dr. James Wilson")
            .summary("All values within normal range.")
            .details(new HashMap<>(Map.of(
                "WBC", "6.5 K/uL",
                "RBC", "4.8 M/uL",
                "Hemoglobin", "14.2 g/dL",
                "Platelets", "250 K/uL"
            ))),
        new MedicalRecord()
            .id("rec-2")
            .patientId("pat-1")
            .category(RecordCategory.LAB_RESULTS)
            .title("Lipid Panel")
            .date(LocalDate.of(2026, 2, 20))
            .provider("Dr. James Wilson")
            .summary("LDL slightly elevated. HDL within normal range.")
            .details(new HashMap<>(Map.of(
                "Total Cholesterol", "215 mg/dL",
                "LDL", "140 mg/dL",
                "HDL", "55 mg/dL",
                "Triglycerides", "150 mg/dL"
            ))),
        new MedicalRecord()
            .id("rec-3")
            .patientId("pat-1")
            .category(RecordCategory.VITALS)
            .title("Vital Signs")
            .date(LocalDate.of(2026, 2, 20))
            .provider("Dr. James Wilson")
            .summary("Blood pressure slightly elevated.")
            .details(new HashMap<>(Map.of(
                "Blood Pressure", "138/88 mmHg",
                "Heart Rate", "72 bpm",
                "Temperature", "98.6\u00B0F",
                "Weight", "155 lbs",
                "Height", "5'6\""
            ))),
        new MedicalRecord()
            .id("rec-4")
            .patientId("pat-1")
            .category(RecordCategory.IMMUNIZATIONS)
            .title("Influenza Vaccine")
            .date(LocalDate.of(2025, 10, 15))
            .provider("Dr. James Wilson")
            .summary("Annual flu shot administered.")
            .details(new HashMap<>(Map.of(
                "Vaccine", "Fluzone Quadrivalent",
                "Lot", "FL-2025-1234",
                "Site", "Left deltoid"
            ))),
        new MedicalRecord()
            .id("rec-5")
            .patientId("pat-1")
            .category(RecordCategory.ALLERGIES)
            .title("Allergy Assessment")
            .date(LocalDate.of(2020, 1, 10))
            .provider("Dr. James Wilson")
            .summary("Known allergies documented.")
            .details(new HashMap<>(Map.of(
                "Penicillin", "Hives moderate severity",
                "Latex", "Contact dermatitis mild severity"
            ))),
        new MedicalRecord()
            .id("rec-6")
            .patientId("pat-2")
            .category(RecordCategory.LAB_RESULTS)
            .title("HbA1c Test")
            .date(LocalDate.of(2026, 2, 15))
            .provider("Dr. James Wilson")
            .summary("HbA1c improved from previous reading.")
            .details(new HashMap<>(Map.of(
                "HbA1c", "6.8%",
                "Previous HbA1c", "7.2%",
                "Fasting Glucose", "118 mg/dL"
            ))),
        new MedicalRecord()
            .id("rec-7")
            .patientId("pat-2")
            .category(RecordCategory.VITALS)
            .title("Vital Signs")
            .date(LocalDate.of(2026, 2, 15))
            .provider("Dr. James Wilson")
            .summary("All vitals within acceptable range.")
            .details(new HashMap<>(Map.of(
                "Blood Pressure", "126/82 mmHg",
                "Heart Rate", "78 bpm",
                "Temperature", "98.4\u00B0F",
                "Weight", "185 lbs",
                "Height", "5'10\""
            ))),
        new MedicalRecord()
            .id("rec-8")
            .patientId("pat-3")
            .category(RecordCategory.LAB_RESULTS)
            .title("Comprehensive Metabolic Panel")
            .date(LocalDate.of(2026, 1, 28))
            .provider("Dr. Maria Garcia")
            .summary("All values normal.")
            .details(new HashMap<>(Map.of(
                "Glucose", "92 mg/dL",
                "BUN", "15 mg/dL",
                "Creatinine", "0.9 mg/dL",
                "Sodium", "140 mEq/L",
                "Potassium", "4.2 mEq/L"
            ))),
        new MedicalRecord()
            .id("rec-9")
            .patientId("pat-2")
            .category(RecordCategory.IMAGING)
            .title("Chest X-Ray")
            .date(LocalDate.of(2026, 1, 10))
            .provider("Dr. James Wilson")
            .summary("No acute cardiopulmonary findings.")
            .details(new HashMap<>(Map.of(
                "Findings", "Clear lung fields bilaterally",
                "Heart", "Normal size and contour",
                "Impression", "Normal chest radiograph"
            ))),
        new MedicalRecord()
            .id("rec-10")
            .patientId("pat-3")
            .category(RecordCategory.VITALS)
            .title("Vital Signs")
            .date(LocalDate.of(2026, 1, 28))
            .provider("Dr. Maria Garcia")
            .summary("All vitals normal.")
            .details(new HashMap<>(Map.of(
                "Blood Pressure", "118/76 mmHg",
                "Heart Rate", "68 bpm",
                "Temperature", "98.7\u00B0F",
                "Weight", "135 lbs",
                "Height", "5'4\""
            )))
    ));

    // ──────────────────────────────────────────────
    // CLINICAL NOTES
    // ──────────────────────────────────────────────
    public static final List<ClinicalNote> clinicalNotes = new ArrayList<>(List.of(
        new ClinicalNote()
            .id("cn-1")
            .patientId("pat-1")
            .doctorId("usr-d1")
            .appointmentId("apt-4")
            .date(LocalDate.of(2026, 2, 20))
            .type(ClinicalNoteType.SOAP)
            .title("Medication Review - Hypertension")
            .content(new SOAPNote()
                .subjective("Patient reports occasional dizziness in the mornings after taking Lisinopril on empty stomach. No headaches, chest pain, or visual changes. Adherent to medication otherwise.")
                .objective("BP 138/88 mmHg. HR 72 bpm. No edema. Lungs clear. Heart regular rate and rhythm.")
                .assessment("Hypertension, currently suboptimally controlled. Likely orthostatic component contributing to dizziness.")
                .plan("Advised taking Lisinopril with breakfast. Increase to 20mg if BP not at goal in 2 weeks. Follow up in 2 weeks. Continue home BP monitoring."))
            .signed(true),
        new ClinicalNote()
            .id("cn-2")
            .patientId("pat-2")
            .doctorId("usr-d1")
            .appointmentId("apt-5")
            .date(LocalDate.of(2026, 2, 15))
            .type(ClinicalNoteType.SOAP)
            .title("HbA1c Review - Diabetes Management")
            .content(new SOAPNote()
                .subjective("Patient reports improved dietary adherence. Walking 30 minutes daily. No hypoglycemic episodes. Occasional tingling in feet.")
                .objective("HbA1c 6.8% (down from 7.2%). Fasting glucose 118 mg/dL. BMI 27.2. Foot exam: intact sensation, no ulcers.")
                .assessment("Type 2 diabetes mellitus with improving glycemic control. Peripheral neuropathy screening negative.")
                .plan("Continue Metformin 500mg BID. Continue lifestyle modifications. Repeat HbA1c in 3 months. Annual eye exam due."))
            .signed(true),
        new ClinicalNote()
            .id("cn-3")
            .patientId("pat-3")
            .doctorId("usr-d2")
            .appointmentId("apt-7")
            .date(LocalDate.of(2026, 1, 28))
            .type(ClinicalNoteType.SOAP)
            .title("Anxiety Management Follow-up")
            .content(new SOAPNote()
                .subjective("Patient reports feeling significantly better since starting Sertraline. Sleep improved. Occasional mild anxiety in social situations but manageable. No side effects.")
                .objective("GAD-7 score: 6 (mild, down from 14). PHQ-9 score: 4 (minimal). Vital signs within normal limits.")
                .assessment("Generalized anxiety disorder, well-controlled on current medication.")
                .plan("Continue Sertraline 50mg daily. Continue therapy sessions. Follow up in 3 months or sooner if symptoms worsen."))
            .signed(true),
        new ClinicalNote()
            .id("cn-4")
            .patientId("pat-1")
            .doctorId("usr-d1")
            .date(LocalDate.of(2026, 1, 5))
            .type(ClinicalNoteType.SOAP)
            .title("Annual Physical Exam")
            .content(new SOAPNote()
                .subjective("Patient presents for annual physical. No new complaints. Asthma well-controlled with PRN albuterol. Hypertension managed with Lisinopril.")
                .objective("BP 134/86 mmHg. HR 70 bpm. BMI 25.1. Lungs clear. Heart RRR. Abdomen soft, non-tender. Skin exam normal.")
                .assessment("Hypertension, controlled. Asthma, well-controlled. Due for routine labs and immunizations.")
                .plan("Order CBC, CMP, lipid panel. Flu vaccine administered. Continue current medications. Follow up for lab review."))
            .signed(true)
    ));

    // ──────────────────────────────────────────────
    // MESSAGE THREADS
    // ──────────────────────────────────────────────
    public static final List<MessageThread> messageThreads = new ArrayList<>(List.of(
        new MessageThread()
            .id("thr-1")
            .participantIds(List.of("usr-p1", "usr-d1"))
            .subject("Blood Pressure Medication Question")
            .lastMessage("Thank you, Dr. Wilson. I will adjust accordingly.")
            .lastMessageTime(OffsetDateTime.of(2026, 3, 1, 14, 30, 0, 0, ZoneOffset.UTC))
            .unreadCount(0),
        new MessageThread()
            .id("thr-2")
            .participantIds(List.of("usr-p2", "usr-d1"))
            .subject("Lab Results Available")
            .lastMessage("Your latest HbA1c results are in. Let me know if you have questions.")
            .lastMessageTime(OffsetDateTime.of(2026, 3, 1, 10, 15, 0, 0, ZoneOffset.UTC))
            .unreadCount(1),
        new MessageThread()
            .id("thr-3")
            .participantIds(List.of("usr-p3", "usr-d2"))
            .subject("Appointment Preparation")
            .lastMessage("Please fast for 12 hours before your appointment.")
            .lastMessageTime(OffsetDateTime.of(2026, 2, 28, 16, 0, 0, 0, ZoneOffset.UTC))
            .unreadCount(1),
        new MessageThread()
            .id("thr-4")
            .participantIds(List.of("usr-p1", "usr-d2"))
            .subject("Referral Confirmation")
            .lastMessage("Your cardiology referral has been approved.")
            .lastMessageTime(OffsetDateTime.of(2026, 2, 27, 9, 0, 0, 0, ZoneOffset.UTC))
            .unreadCount(0)
    ));

    // ──────────────────────────────────────────────
    // MESSAGES
    // ──────────────────────────────────────────────
    public static final List<Message> messages = new ArrayList<>(List.of(
        new Message()
            .id("msg-1")
            .threadId("thr-1")
            .senderId("usr-p1")
            .receiverId("usr-d1")
            .content("Dr. Wilson, I have been experiencing some dizziness after taking my blood pressure medication in the morning. Should I be concerned?")
            .timestamp(OffsetDateTime.of(2026, 3, 1, 10, 0, 0, 0, ZoneOffset.UTC))
            .status(MessageStatus.READ),
        new Message()
            .id("msg-2")
            .threadId("thr-1")
            .senderId("usr-d1")
            .receiverId("usr-p1")
            .content("Sarah, dizziness can be a side effect. Try taking it with food and monitor your BP at home. If it persists, we can adjust the dosage at your next visit.")
            .timestamp(OffsetDateTime.of(2026, 3, 1, 12, 15, 0, 0, ZoneOffset.UTC))
            .status(MessageStatus.READ),
        new Message()
            .id("msg-3")
            .threadId("thr-1")
            .senderId("usr-p1")
            .receiverId("usr-d1")
            .content("Thank you, Dr. Wilson. I will adjust accordingly.")
            .timestamp(OffsetDateTime.of(2026, 3, 1, 14, 30, 0, 0, ZoneOffset.UTC))
            .status(MessageStatus.READ),
        new Message()
            .id("msg-4")
            .threadId("thr-2")
            .senderId("usr-d1")
            .receiverId("usr-p2")
            .content("Your latest HbA1c results are in. Let me know if you have questions.")
            .timestamp(OffsetDateTime.of(2026, 3, 1, 10, 15, 0, 0, ZoneOffset.UTC))
            .status(MessageStatus.DELIVERED),
        new Message()
            .id("msg-5")
            .threadId("thr-3")
            .senderId("usr-d2")
            .receiverId("usr-p3")
            .content("Please fast for 12 hours before your appointment.")
            .timestamp(OffsetDateTime.of(2026, 2, 28, 16, 0, 0, 0, ZoneOffset.UTC))
            .status(MessageStatus.DELIVERED),
        new Message()
            .id("msg-6")
            .threadId("thr-4")
            .senderId("usr-d2")
            .receiverId("usr-p1")
            .content("Your cardiology referral has been approved. You can schedule your visit at your convenience.")
            .timestamp(OffsetDateTime.of(2026, 2, 27, 9, 0, 0, 0, ZoneOffset.UTC))
            .status(MessageStatus.READ),
        new Message()
            .id("msg-7")
            .threadId("thr-4")
            .senderId("usr-p1")
            .receiverId("usr-d2")
            .content("Thank you, Dr. Garcia. I already have an appointment on March 5th.")
            .timestamp(OffsetDateTime.of(2026, 2, 27, 11, 30, 0, 0, ZoneOffset.UTC))
            .status(MessageStatus.READ)
    ));

    // ──────────────────────────────────────────────
    // CHECK-INS
    // ──────────────────────────────────────────────
    public static final List<CheckIn> checkins = new ArrayList<>(List.of(
        new CheckIn()
            .id("ci-1")
            .appointmentId("apt-1")
            .patientId("pat-1")
            .status(CheckInStatus.WAITING),
        new CheckIn()
            .id("ci-2")
            .appointmentId("apt-2")
            .patientId("pat-2")
            .status(CheckInStatus.CHECKED_IN)
            .arrivalTime(OffsetDateTime.of(2026, 3, 2, 9, 45, 0, 0, ZoneOffset.UTC))
            .checkInTime(OffsetDateTime.of(2026, 3, 2, 9, 50, 0, 0, ZoneOffset.UTC))
            .roomNumber("203")
            .notes("Insurance card on file verified."),
        new CheckIn()
            .id("ci-3")
            .appointmentId("apt-3")
            .patientId("pat-3")
            .status(CheckInStatus.WAITING)
            .notes("New patient — needs intake forms.")
    ));

    // ──────────────────────────────────────────────
    // CALENDAR ENTRIES (non-appointment blocks)
    // ──────────────────────────────────────────────
    public static final List<CalendarEntry> calendarEntries = new ArrayList<>(List.of(
        new CalendarEntry()
            .id("cal-1")
            .providerId("usr-d1")
            .date(LocalDate.of(2026, 3, 2))
            .startTime("12:00")
            .endTime("13:00")
            .entryType(CalendarEntryType.BREAK)
            .title("Lunch Break"),
        new CalendarEntry()
            .id("cal-2")
            .providerId("usr-d1")
            .date(LocalDate.of(2026, 3, 3))
            .startTime("08:00")
            .endTime("09:00")
            .entryType(CalendarEntryType.MEETING)
            .title("Staff Meeting")
            .description("Weekly department standup"),
        new CalendarEntry()
            .id("cal-3")
            .providerId("usr-d2")
            .date(LocalDate.of(2026, 3, 2))
            .startTime("14:00")
            .endTime("15:00")
            .entryType(CalendarEntryType.BLOCK)
            .title("Admin Block")
            .description("Chart review and documentation"),
        new CalendarEntry()
            .id("cal-4")
            .providerId("usr-d2")
            .date(LocalDate.of(2026, 3, 4))
            .startTime("14:00")
            .endTime("16:00")
            .entryType(CalendarEntryType.PERSONAL)
            .title("Personal Time"),
        new CalendarEntry()
            .id("cal-5")
            .providerId("usr-d1")
            .date(LocalDate.of(2026, 3, 5))
            .startTime("08:00")
            .endTime("08:30")
            .entryType(CalendarEntryType.MEETING)
            .title("Case Conference")
            .description("Multi-disciplinary case review"),
        new CalendarEntry()
            .id("cal-6")
            .providerId("usr-d2")
            .date(LocalDate.of(2026, 3, 5))
            .startTime("12:00")
            .endTime("13:00")
            .entryType(CalendarEntryType.BREAK)
            .title("Lunch Break")
    ));

    // ──────────────────────────────────────────────
    // INVOICES
    // ──────────────────────────────────────────────
    public static final List<Invoice> invoices = new ArrayList<>(List.of(
        new Invoice()
            .id("inv-1")
            .patientId("pat-1")
            .appointmentId("apt-4")
            .type(PaymentType.SERVICE)
            .description("Follow-up Visit - Medication Review")
            .date(LocalDate.of(2026, 2, 20))
            .amount(150.0)
            .status(PaymentStatus.PAID)
            .paidDate(LocalDate.of(2026, 2, 20))
            .paymentMethod("Credit Card"),
        new Invoice()
            .id("inv-2")
            .patientId("pat-2")
            .appointmentId("apt-5")
            .type(PaymentType.SERVICE)
            .description("Lab Review - HbA1c Results")
            .date(LocalDate.of(2026, 2, 15))
            .amount(200.0)
            .status(PaymentStatus.PAID)
            .paidDate(LocalDate.of(2026, 2, 16))
            .paymentMethod("Insurance"),
        new Invoice()
            .id("inv-3")
            .patientId("pat-3")
            .appointmentId("apt-7")
            .type(PaymentType.SERVICE)
            .description("Follow-up Visit - Anxiety Management")
            .date(LocalDate.of(2026, 1, 28))
            .amount(175.0)
            .status(PaymentStatus.OVERDUE),
        new Invoice()
            .id("inv-4")
            .patientId("pat-1")
            .appointmentId("apt-9")
            .type(PaymentType.NO_SHOW_PENALTY)
            .description("No-Show Penalty - Dermatology Consultation")
            .date(LocalDate.of(2026, 2, 10))
            .amount(50.0)
            .status(PaymentStatus.PENDING),
        new Invoice()
            .id("inv-5")
            .patientId("pat-2")
            .appointmentId("apt-10")
            .type(PaymentType.NO_SHOW_PENALTY)
            .description("No-Show Penalty - Follow-up Visit")
            .date(LocalDate.of(2026, 1, 20))
            .amount(50.0)
            .status(PaymentStatus.OVERDUE),
        new Invoice()
            .id("inv-6")
            .patientId("pat-1")
            .appointmentId("apt-1")
            .type(PaymentType.SERVICE)
            .description("Follow-up Visit - Blood Pressure")
            .date(LocalDate.of(2026, 3, 2))
            .amount(150.0)
            .status(PaymentStatus.PENDING)
    ));
}
