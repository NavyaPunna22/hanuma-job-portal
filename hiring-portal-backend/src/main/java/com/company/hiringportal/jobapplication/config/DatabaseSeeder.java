package com.company.hiringportal.jobapplication.config;

import com.company.hiringportal.authentication.entity.User;
import com.company.hiringportal.authentication.repository.UserRepository;
import com.company.hiringportal.jobapplication.entity.JobApplication;
import com.company.hiringportal.jobapplication.repository.JobApplicationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Random;

/**
 * Database Seeder - Seeds initial data for users and job applications
 * Creates 30 users, 3 admins, and sample job applications
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class DatabaseSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final JobApplicationRepository jobApplicationRepository;
    private final PasswordEncoder passwordEncoder;

    private static final String DEFAULT_PASSWORD = "password123";

    // Sample data arrays
    private static final String[] FIRST_NAMES = {
        "Rahul", "Priya", "Amit", "Sneha", "Vikram", "Anjali", "Rohit", "Neha", "Suresh", "Kavita",
        "Arun", "Deepa", "Rajesh", "Pooja", "Kiran", "Meera", "Sanjay", "Divya", "Manish", "Swati",
        "Vivek", "Rekha", "Gaurav", "Nisha", "Anand", "Shweta", "Nikhil", "Ritu", "Varun", "Aarti",
        "Harsh", "Sunita", "Pankaj"
    };

    private static final String[] LAST_NAMES = {
        "Sharma", "Patel", "Singh", "Kumar", "Gupta", "Verma", "Reddy", "Joshi", "Mehta", "Agarwal",
        "Mishra", "Kapoor", "Nair", "Iyer", "Rao", "Das", "Chatterjee", "Banerjee", "Pillai", "Menon"
    };

    private static final String[] ROLES = {
        "Frontend Developer", "Backend Developer", "Full Stack Developer",
        "DevOps Engineer", "QA Engineer", "UI/UX Designer"
    };

    private static final String[] COMPANIES = {
        "TCS", "Infosys", "Wipro", "HCL", "Tech Mahindra", "Cognizant", "Accenture",
        "IBM", "Capgemini", "Mindtree", "L&T Infotech", "Mphasis", "Hexaware",
        "Persistent", "Cyient", "NIIT Technologies", "Zensar", "Sonata Software"
    };

    private static final String[] CTC_OPTIONS = {
        "2-4 LPA", "4-6 LPA", "6-8 LPA", "8-10 LPA", "10-12 LPA",
        "12-14 LPA", "14-16 LPA", "16-18 LPA", "18-20 LPA", "20-22 LPA"
    };

    private static final String[] EXPECTED_CTC_OPTIONS = {
        "4-6 LPA", "6-8 LPA", "8-10 LPA", "10-12 LPA", "12-14 LPA",
        "14-16 LPA", "16-18 LPA", "18-20 LPA", "20-22 LPA", "22-24 LPA",
        "24-26 LPA", "26-28 LPA", "28-30 LPA"
    };

    private static final String[] NOTICE_PERIODS = {
        "Up to 15 days", "15-30 days", "1-2 months", "2-3 months"
    };

    private static final String[] CITIES = {
        "Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai", "Pune",
        "Kolkata", "Ahmedabad", "Jaipur", "Noida", "Gurgaon", "Chandigarh"
    };

    private static final JobApplication.ApplicationStatus[] STATUSES = {
        JobApplication.ApplicationStatus.SUBMITTED,
        JobApplication.ApplicationStatus.REVIEWED,
        JobApplication.ApplicationStatus.ACCEPTED,
        JobApplication.ApplicationStatus.REJECTED
    };

    private final Random random = new Random();

    @Override
    public void run(String... args) {
        log.info("========================================");
        log.info("Starting Database Seeder...");
        log.info("========================================");

        // Check if data already exists
        if (userRepository.count() > 0) {
            log.info("Database already has {} users. Skipping seeding.", userRepository.count());
            log.info("To re-seed, please clear the database first.");
            return;
        }

        String encodedPassword = passwordEncoder.encode(DEFAULT_PASSWORD);
        log.info("Encoded password generated for all users");

        // Seed Admins
        List<User> admins = seedAdmins(encodedPassword);
        log.info("✅ Created {} admin users", admins.size());

        // Seed Users
        List<User> users = seedUsers(encodedPassword);
        log.info("✅ Created {} regular users", users.size());

        // Seed Job Applications
        List<JobApplication> applications = seedJobApplications(users);
        log.info("✅ Created {} job applications", applications.size());

        log.info("========================================");
        log.info("Database Seeding Completed Successfully!");
        log.info("========================================");
        log.info("Summary:");
        log.info("  - Total Admins: {}", admins.size());
        log.info("  - Total Users: {}", users.size());
        log.info("  - Total Applications: {}", applications.size());
        log.info("========================================");
        log.info("Login Credentials:");
        log.info("  - Admin: admin1@company.com / password123");
        log.info("  - User: user1@gmail.com / password123");
        log.info("========================================");
    }

    private List<User> seedAdmins(String encodedPassword) {
        List<User> admins = new ArrayList<>();

        String[][] adminData = {
            {"Admin One", "admin1@company.com", "9000000001"},
            {"Admin Two", "admin2@company.com", "9000000002"},
            {"Admin Three", "admin3@company.com", "9000000003"}
        };

        for (String[] data : adminData) {
            User admin = new User();
            admin.setFullName(data[0]);
            admin.setEmail(data[1]);
            admin.setMobileNumber(data[2]);
            admin.setPassword(encodedPassword);
            admin.setRole(User.Role.ADMIN);
            admin.setCreatedAt(LocalDateTime.now().minusDays(random.nextInt(30)));
            admin.setUpdatedAt(LocalDateTime.now());

            admins.add(userRepository.save(admin));
            log.debug("Created admin: {}", data[1]);
        }

        return admins;
    }

    private List<User> seedUsers(String encodedPassword) {
        List<User> users = new ArrayList<>();

        for (int i = 1; i <= 30; i++) {
            String firstName = FIRST_NAMES[random.nextInt(FIRST_NAMES.length)];
            String lastName = LAST_NAMES[random.nextInt(LAST_NAMES.length)];
            String fullName = firstName + " " + lastName;

            User user = new User();
            user.setFullName(fullName);
            user.setEmail("user" + i + "@gmail.com");
            user.setMobileNumber("98" + String.format("%08d", 10000000 + i));
            user.setPassword(encodedPassword);
            user.setRole(User.Role.USER);
            user.setCreatedAt(LocalDateTime.now().minusDays(random.nextInt(60)));
            user.setUpdatedAt(LocalDateTime.now());

            users.add(userRepository.save(user));
            log.debug("Created user: user{}@gmail.com", i);
        }

        return users;
    }

    private List<JobApplication> seedJobApplications(List<User> users) {
        List<JobApplication> applications = new ArrayList<>();

        // Create applications for about 25 users
        for (int i = 0; i < 25; i++) {
            User user = users.get(i % users.size());

            String city = CITIES[random.nextInt(CITIES.length)];

            JobApplication application = new JobApplication();
            application.setFullName(user.getFullName());
            application.setEmail(user.getEmail());
            application.setMobileNumber(user.getMobileNumber());
            application.setPhoneNumber(user.getMobileNumber());
            application.setRoleApplied(ROLES[random.nextInt(ROLES.length)]);
            application.setYearsOfExperience(random.nextInt(15) + 1);
            application.setAddress(random.nextInt(999) + 1 + ", Street " + (random.nextInt(50) + 1) + ", " + city + ", India - " + (400000 + random.nextInt(100000)));
            application.setCurrentCtc(CTC_OPTIONS[random.nextInt(CTC_OPTIONS.length)]);
            application.setExpectedCtc(EXPECTED_CTC_OPTIONS[random.nextInt(EXPECTED_CTC_OPTIONS.length)]);
            application.setNoticePeriod(NOTICE_PERIODS[random.nextInt(NOTICE_PERIODS.length)]);
            application.setCurrentCompany(COMPANIES[random.nextInt(COMPANIES.length)]);
            application.setConsentAccepted(true);
            application.setResumeFilePath("seeded-resume-" + (i + 1) + ".pdf");
            application.setApplicationStatus(STATUSES[random.nextInt(STATUSES.length)]);

            applications.add(jobApplicationRepository.save(application));
            log.debug("Created job application for: {}", user.getEmail());
        }

        return applications;
    }
}

