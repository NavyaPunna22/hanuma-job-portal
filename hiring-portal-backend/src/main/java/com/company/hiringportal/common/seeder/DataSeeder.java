package com.company.hiringportal.common.seeder;

import com.company.hiringportal.authentication.entity.User;
import com.company.hiringportal.authentication.repository.UserRepository;
import com.company.hiringportal.jobapplication.entity.JobApplication;
import com.company.hiringportal.jobapplication.repository.JobApplicationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final JobApplicationRepository jobApplicationRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        log.info("Starting database seeding...");
        seedUsers();
        seedJobApplications();
        log.info("Database seeding completed successfully!");
    }

    private void seedUsers() {
        List<User> users = new ArrayList<>();
        String encodedPassword = passwordEncoder.encode("password123");
        int newUsersCount = 0;
        int skippedUsersCount = 0;

        // Add Admin Users
        if (!userRepository.existsByEmail("admin@jobportal.com")) {
            User admin1 = new User();
            admin1.setFullName("Admin Kumar");
            admin1.setEmail("admin@jobportal.com");
            admin1.setMobileNumber("9999999999");
            admin1.setPassword(encodedPassword);
            admin1.setRole(User.Role.ADMIN);
            users.add(admin1);
            newUsersCount++;
        } else {
            skippedUsersCount++;
        }

        if (!userRepository.existsByEmail("superadmin@jobportal.com")) {
            User admin2 = new User();
            admin2.setFullName("Super Admin");
            admin2.setEmail("superadmin@jobportal.com");
            admin2.setMobileNumber("9999999998");
            admin2.setPassword(encodedPassword);
            admin2.setRole(User.Role.ADMIN);
            users.add(admin2);
            newUsersCount++;
        } else {
            skippedUsersCount++;
        }

        // Add Regular Users
        String[][] userData = {
                {"Rajesh Kumar", "rajesh.kumar@gmail.com", "9876543210"},
                {"Priya Sharma", "priya.sharma@gmail.com", "9876543211"},
                {"Amit Patel", "amit.patel@gmail.com", "9876543212"},
                {"Sneha Reddy", "sneha.reddy@gmail.com", "9876543213"},
                {"Vikram Singh", "vikram.singh@gmail.com", "9876543214"},
                {"Ananya Iyer", "ananya.iyer@gmail.com", "9876543215"},
                {"Arjun Gupta", "arjun.gupta@gmail.com", "9876543216"},
                {"Divya Menon", "divya.menon@gmail.com", "9876543217"},
                {"Rohan Verma", "rohan.verma@gmail.com", "9876543218"},
                {"Kavya Nair", "kavya.nair@gmail.com", "9876543219"},
                {"Siddharth Joshi", "siddharth.joshi@gmail.com", "9876543220"},
                {"Aisha Khan", "aisha.khan@gmail.com", "9876543221"},
                {"Karan Kapoor", "karan.kapoor@gmail.com", "9876543222"},
                {"Meera Desai", "meera.desai@gmail.com", "9876543223"},
                {"Aditya Rao", "aditya.rao@gmail.com", "9876543224"},
                {"Ritika Malhotra", "ritika.malhotra@gmail.com", "9876543225"},
                {"Varun Chopra", "varun.chopra@gmail.com", "9876543226"},
                {"Ishita Banerjee", "ishita.banerjee@gmail.com", "9876543227"},
                {"Nikhil Pillai", "nikhil.pillai@gmail.com", "9876543228"},
                {"Pooja Agarwal", "pooja.agarwal@gmail.com", "9876543229"},
                {"Rahul Saxena", "rahul.saxena@gmail.com", "9876543230"},
                {"Tanvi Bhatt", "tanvi.bhatt@gmail.com", "9876543231"},
                {"Dev Arora", "dev.arora@gmail.com", "9876543232"},
                {"Smita Kulkarni", "smita.kulkarni@gmail.com", "9876543233"},
                {"Harsh Mehta", "harsh.mehta@gmail.com", "9876543234"},
                {"Nisha Sinha", "nisha.sinha@gmail.com", "9876543235"},
                {"Abhishek Jain", "abhishek.jain@gmail.com", "9876543236"},
                {"Riya Das", "riya.das@gmail.com", "9876543237"},
                {"Sahil Bhatia", "sahil.bhatia@gmail.com", "9876543238"},
                {"Anjali Mishra", "anjali.mishra@gmail.com", "9876543239"},
                {"Yash Pandey", "yash.pandey@gmail.com", "9876543240"},
                {"Shreya Ghosh", "shreya.ghosh@gmail.com", "9876543241"},
                {"Kunal Thakur", "kunal.thakur@gmail.com", "9876543242"},
                {"Aditi Chauhan", "aditi.chauhan@gmail.com", "9876543243"},
                {"Manish Dubey", "manish.dubey@gmail.com", "9876543244"},
                {"Preeti Tiwari", "preeti.tiwari@gmail.com", "9876543245"},
                {"Gaurav Misra", "gaurav.misra@gmail.com", "9876543246"},
                {"Swati Yadav", "swati.yadav@gmail.com", "9876543247"},
                {"Akash Bhardwaj", "akash.bhardwaj@gmail.com", "9876543248"},
                {"Neha Chawla", "neha.chawla@gmail.com", "9876543249"},
                {"Vishal Sethi", "vishal.sethi@gmail.com", "9876543250"},
                {"Sakshi Rawat", "sakshi.rawat@gmail.com", "9876543251"},
                {"Ashwin Reddy", "ashwin.reddy@gmail.com", "9876543252"},
                {"Pallavi Joshi", "pallavi.joshi@gmail.com", "9876543253"},
                {"Deepak Rana", "deepak.rana@gmail.com", "9876543254"},
                {"Shweta Iyer", "shweta.iyer@gmail.com", "9876543255"},
                {"Mohit Bose", "mohit.bose@gmail.com", "9876543256"},
                {"Aarti Tripathi", "aarti.tripathi@gmail.com", "9876543257"},
                {"Pankaj Gupta", "pankaj.gupta@gmail.com", "9876543258"},
                {"Radhika Singh", "radhika.singh@gmail.com", "9876543259"}
        };

        for (String[] data : userData) {
            if (!userRepository.existsByEmail(data[1])) {
                User user = new User();
                user.setFullName(data[0]);
                user.setEmail(data[1]);
                user.setMobileNumber(data[2]);
                user.setPassword(encodedPassword);
                user.setRole(User.Role.USER);
                users.add(user);
                newUsersCount++;
            } else {
                skippedUsersCount++;
            }
        }

        if (!users.isEmpty()) {
            userRepository.saveAll(users);
        }
        log.info("Users seeding: {} new users created, {} existing users skipped", newUsersCount, skippedUsersCount);
    }

    private void seedJobApplications() {
        List<JobApplication> applications = new ArrayList<>();
        int newApplicationsCount = 0;
        int skippedApplicationsCount = 0;

        String[][] applicationData = {
                {"Rajesh Kumar", "rajesh.kumar@gmail.com", "9876543210", "Frontend Developer", "5", "/resumes/rajesh_kumar.pdf"},
                {"Priya Sharma", "priya.sharma@gmail.com", "9876543211", "Backend Developer", "3", "/resumes/priya_sharma.pdf"},
                {"Amit Patel", "amit.patel@gmail.com", "9876543212", "Full Stack Developer", "7", "/resumes/amit_patel.pdf"},
                {"Sneha Reddy", "sneha.reddy@gmail.com", "9876543213", "QA Engineer", "4", "/resumes/sneha_reddy.pdf"},
                {"Vikram Singh", "vikram.singh@gmail.com", "9876543214", "DevOps Engineer", "6", "/resumes/vikram_singh.pdf"},
                {"Ananya Iyer", "ananya.iyer@gmail.com", "9876543215", "Frontend Developer", "2", "/resumes/ananya_iyer.pdf"},
                {"Arjun Gupta", "arjun.gupta@gmail.com", "9876543216", "Backend Developer", "8", "/resumes/arjun_gupta.pdf"},
                {"Divya Menon", "divya.menon@gmail.com", "9876543217", "Full Stack Developer", "5", "/resumes/divya_menon.pdf"},
                {"Rohan Verma", "rohan.verma@gmail.com", "9876543218", "QA Engineer", "3", "/resumes/rohan_verma.pdf"},
                {"Kavya Nair", "kavya.nair@gmail.com", "9876543219", "DevOps Engineer", "4", "/resumes/kavya_nair.pdf"},
                {"Siddharth Joshi", "siddharth.joshi@gmail.com", "9876543220", "Frontend Developer", "6", "/resumes/siddharth_joshi.pdf"},
                {"Aisha Khan", "aisha.khan@gmail.com", "9876543221", "Backend Developer", "9", "/resumes/aisha_khan.pdf"},
                {"Karan Kapoor", "karan.kapoor@gmail.com", "9876543222", "Full Stack Developer", "10", "/resumes/karan_kapoor.pdf"},
                {"Meera Desai", "meera.desai@gmail.com", "9876543223", "QA Engineer", "2", "/resumes/meera_desai.pdf"},
                {"Aditya Rao", "aditya.rao@gmail.com", "9876543224", "DevOps Engineer", "7", "/resumes/aditya_rao.pdf"},
                {"Ritika Malhotra", "ritika.malhotra@gmail.com", "9876543225", "Frontend Developer", "4", "/resumes/ritika_malhotra.pdf"},
                {"Varun Chopra", "varun.chopra@gmail.com", "9876543226", "Backend Developer", "5", "/resumes/varun_chopra.pdf"},
                {"Ishita Banerjee", "ishita.banerjee@gmail.com", "9876543227", "Full Stack Developer", "3", "/resumes/ishita_banerjee.pdf"},
                {"Nikhil Pillai", "nikhil.pillai@gmail.com", "9876543228", "QA Engineer", "8", "/resumes/nikhil_pillai.pdf"},
                {"Pooja Agarwal", "pooja.agarwal@gmail.com", "9876543229", "DevOps Engineer", "6", "/resumes/pooja_agarwal.pdf"},
                {"Rahul Saxena", "rahul.saxena@gmail.com", "9876543230", "Frontend Developer", "1", "/resumes/rahul_saxena.pdf"},
                {"Tanvi Bhatt", "tanvi.bhatt@gmail.com", "9876543231", "Backend Developer", "4", "/resumes/tanvi_bhatt.pdf"},
                {"Dev Arora", "dev.arora@gmail.com", "9876543232", "Full Stack Developer", "9", "/resumes/dev_arora.pdf"},
                {"Smita Kulkarni", "smita.kulkarni@gmail.com", "9876543233", "QA Engineer", "5", "/resumes/smita_kulkarni.pdf"},
                {"Harsh Mehta", "harsh.mehta@gmail.com", "9876543234", "DevOps Engineer", "3", "/resumes/harsh_mehta.pdf"},
                {"Nisha Sinha", "nisha.sinha@gmail.com", "9876543235", "Frontend Developer", "7", "/resumes/nisha_sinha.pdf"},
                {"Abhishek Jain", "abhishek.jain@gmail.com", "9876543236", "Backend Developer", "2", "/resumes/abhishek_jain.pdf"},
                {"Riya Das", "riya.das@gmail.com", "9876543237", "Full Stack Developer", "6", "/resumes/riya_das.pdf"},
                {"Sahil Bhatia", "sahil.bhatia@gmail.com", "9876543238", "QA Engineer", "4", "/resumes/sahil_bhatia.pdf"},
                {"Anjali Mishra", "anjali.mishra@gmail.com", "9876543239", "DevOps Engineer", "8", "/resumes/anjali_mishra.pdf"},
                {"Yash Pandey", "yash.pandey@gmail.com", "9876543240", "Frontend Developer", "3", "/resumes/yash_pandey.pdf"},
                {"Shreya Ghosh", "shreya.ghosh@gmail.com", "9876543241", "Backend Developer", "5", "/resumes/shreya_ghosh.pdf"},
                {"Kunal Thakur", "kunal.thakur@gmail.com", "9876543242", "Full Stack Developer", "10", "/resumes/kunal_thakur.pdf"},
                {"Aditi Chauhan", "aditi.chauhan@gmail.com", "9876543243", "QA Engineer", "1", "/resumes/aditi_chauhan.pdf"},
                {"Manish Dubey", "manish.dubey@gmail.com", "9876543244", "DevOps Engineer", "9", "/resumes/manish_dubey.pdf"},
                {"Preeti Tiwari", "preeti.tiwari@gmail.com", "9876543245", "Frontend Developer", "6", "/resumes/preeti_tiwari.pdf"},
                {"Gaurav Misra", "gaurav.misra@gmail.com", "9876543246", "Backend Developer", "4", "/resumes/gaurav_misra.pdf"},
                {"Swati Yadav", "swati.yadav@gmail.com", "9876543247", "Full Stack Developer", "2", "/resumes/swati_yadav.pdf"},
                {"Akash Bhardwaj", "akash.bhardwaj@gmail.com", "9876543248", "QA Engineer", "7", "/resumes/akash_bhardwaj.pdf"},
                {"Neha Chawla", "neha.chawla@gmail.com", "9876543249", "DevOps Engineer", "5", "/resumes/neha_chawla.pdf"},
                {"Vishal Sethi", "vishal.sethi@gmail.com", "9876543250", "Frontend Developer", "8", "/resumes/vishal_sethi.pdf"},
                {"Sakshi Rawat", "sakshi.rawat@gmail.com", "9876543251", "Backend Developer", "3", "/resumes/sakshi_rawat.pdf"},
                {"Ashwin Reddy", "ashwin.reddy@gmail.com", "9876543252", "Full Stack Developer", "6", "/resumes/ashwin_reddy.pdf"},
                {"Pallavi Joshi", "pallavi.joshi@gmail.com", "9876543253", "QA Engineer", "4", "/resumes/pallavi_joshi.pdf"},
                {"Deepak Rana", "deepak.rana@gmail.com", "9876543254", "DevOps Engineer", "10", "/resumes/deepak_rana.pdf"},
                {"Shweta Iyer", "shweta.iyer@gmail.com", "9876543255", "Frontend Developer", "1", "/resumes/shweta_iyer.pdf"},
                {"Mohit Bose", "mohit.bose@gmail.com", "9876543256", "Backend Developer", "7", "/resumes/mohit_bose.pdf"},
                {"Aarti Tripathi", "aarti.tripathi@gmail.com", "9876543257", "Full Stack Developer", "5", "/resumes/aarti_tripathi.pdf"},
                {"Pankaj Gupta", "pankaj.gupta@gmail.com", "9876543258", "QA Engineer", "9", "/resumes/pankaj_gupta.pdf"},
                {"Radhika Singh", "radhika.singh@gmail.com", "9876543259", "DevOps Engineer", "2", "/resumes/radhika_singh.pdf"}
        };

        for (String[] data : applicationData) {
            if (!jobApplicationRepository.existsByEmail(data[1])) {
                JobApplication application = new JobApplication();
                application.setFullName(data[0]);
                application.setEmail(data[1]);
                application.setPhoneNumber(data[2]);
                application.setRoleApplied(data[3]);
                application.setYearsOfExperience(Integer.parseInt(data[4]));
                application.setResumeFilePath(data[5]);
                applications.add(application);
                newApplicationsCount++;
            } else {
                skippedApplicationsCount++;
            }
        }

        if (!applications.isEmpty()) {
            jobApplicationRepository.saveAll(applications);
        }
        log.info("Job applications seeding: {} new applications created, {} existing applications skipped", newApplicationsCount, skippedApplicationsCount);
    }
}
