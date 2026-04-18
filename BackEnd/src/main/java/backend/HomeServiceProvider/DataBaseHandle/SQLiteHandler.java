package backend.HomeServiceProvider.DataBaseHandle;

import backend.HomeServiceProvider.Util.PasswordUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.stereotype.Service;
import jakarta.annotation.PostConstruct;
import java.sql.PreparedStatement;
import java.sql.Statement;
import java.util.*;

@Service
public class SQLiteHandler {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Autowired
    private PasswordUtil passwordUtil;

    @PostConstruct
    public void init() {
        try {
            jdbcTemplate.execute("PRAGMA journal_mode=WAL;");
            jdbcTemplate.execute("PRAGMA foreign_keys = ON;");
            
            
        } catch (Exception e) {        }
        jdbcTemplate.execute("CREATE TABLE IF NOT EXISTS provider (" +
                "id INTEGER PRIMARY KEY AUTOINCREMENT, " +
                "name TEXT, email TEXT, phone TEXT, username TEXT, password TEXT, " +
                "state TEXT, district TEXT, taluka TEXT, " +
                "image TEXT, services TEXT, " +
                "short_description TEXT, description TEXT, " +
                "experience TEXT, education TEXT, response_time TEXT, availability TEXT, " +
                "active BOOLEAN, suspended BOOLEAN DEFAULT 0, rating REAL)");

        jdbcTemplate.execute("CREATE TABLE IF NOT EXISTS customer (" +
                "id INTEGER PRIMARY KEY AUTOINCREMENT, " +
                "name TEXT, email TEXT, phone TEXT, password TEXT, " +
                "state TEXT, district TEXT, taluka TEXT, image TEXT, active BOOLEAN DEFAULT 1, suspended BOOLEAN DEFAULT 0)");

        jdbcTemplate.execute("CREATE TABLE IF NOT EXISTS booking (" +
                "id INTEGER PRIMARY KEY AUTOINCREMENT, " +
                "customer_id INTEGER, provider_id INTEGER, " +
                "customer_name TEXT, service TEXT, date TEXT, notes TEXT, status TEXT)");

        jdbcTemplate.execute("CREATE TABLE IF NOT EXISTS review (" +
                "id INTEGER PRIMARY KEY AUTOINCREMENT, " +
                "provider_id INTEGER, customer_id INTEGER, user TEXT, rating INTEGER, feedback TEXT, status TEXT)");

        jdbcTemplate.execute("CREATE TABLE IF NOT EXISTS review_images (" +
                "id INTEGER PRIMARY KEY AUTOINCREMENT, " +
                "review_id INTEGER, " +
                "image_url TEXT, " +
                "FOREIGN KEY (review_id) REFERENCES review(id) ON DELETE CASCADE)");

        jdbcTemplate.execute("CREATE TABLE IF NOT EXISTS feedback (" +
                "id INTEGER PRIMARY KEY AUTOINCREMENT, " +
                "user TEXT, role TEXT, rating INTEGER, feedback TEXT, status TEXT)");

        jdbcTemplate.execute("CREATE TABLE IF NOT EXISTS admin (" +
                "id INTEGER PRIMARY KEY AUTOINCREMENT, " +
                "username TEXT UNIQUE, password TEXT)");

        jdbcTemplate.execute("CREATE TABLE IF NOT EXISTS email_verification (" +
                "id INTEGER PRIMARY KEY AUTOINCREMENT, " +
                "email TEXT UNIQUE, role TEXT, user_data TEXT, verified BOOLEAN DEFAULT 0, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)");

        jdbcTemplate.execute("CREATE TABLE IF NOT EXISTS password_reset_request (" +
                "id INTEGER PRIMARY KEY AUTOINCREMENT, " +
                "email TEXT, role TEXT, is_used BOOLEAN DEFAULT 0, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)");

        List<Map<String, Object>> admins = jdbcTemplate.queryForList("SELECT * FROM admin");
        if (admins.isEmpty()) {
            String hashedPassword = passwordUtil.encodePassword("Home@Services");
            jdbcTemplate.update("INSERT INTO admin (username, password) VALUES (?, ?)",
                    "HomeServiceProvider", hashedPassword);
        }
    }

    // --- HELPERS ---
    public List<Map<String, Object>> getAll(String table) {
        return jdbcTemplate.queryForList("SELECT * FROM " + table);
    }

    public List<Map<String, Object>> getActiveProviders() {
        return jdbcTemplate.queryForList("SELECT * FROM provider WHERE active = 1 AND suspended = 0");
    }

    public Map<String, Object> getById(String table, Long id) {
        try {
            return jdbcTemplate.queryForMap("SELECT * FROM " + table + " WHERE id = ?", id);
        } catch (Exception e) { return null; }
    }

    public Map<String, Object> login(String table, String email, String password) {
        
        try {
            String col = table.equals("admin") ? "username" : "email";
            

            Map<String, Object> user = jdbcTemplate.queryForMap("SELECT * FROM " + table + " WHERE " + col + " = ?", email);
            

            if (user != null) {
                String storedPassword = (String) user.get("password");
                boolean isMatch = passwordUtil.verifyPassword(password, storedPassword);
                if (isMatch)
                    return user;
                
            }
            return null;
        } catch (EmptyResultDataAccessException e) {            return null;        
        }  catch (Exception e) {            return null;        }
    }

    public Map<String, Object> secureLogin(String table, String email, String password) {
        return login(table, email, password);
    }

    // --- INSERTS ---
    public synchronized void saveProvider(String name, String email, String phone, String username, String pass, String state, String dist, String taluka, String services, String image, String shortDesc, String desc, String exp, String edu, String resp, String avail) {
        String hashedPassword = passwordUtil.encodePassword(pass);
        String sql = "INSERT INTO provider (name, email, phone, username, password, state, district, taluka, services, image, short_description, description, experience, education, response_time, availability, active, suspended, rating) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 0, 0.0)";
        jdbcTemplate.update(sql, name, email, phone, username, hashedPassword, state, dist, taluka, services, image, shortDesc, desc, exp, edu, resp, avail);
    }

    public synchronized void saveCustomer(String name, String email, String phone, String pass, String state, String dist, String taluka, String image) {
        String hashedPassword = passwordUtil.encodePassword(pass);
        String sql = "INSERT INTO customer (name, email, phone, password, state, district, taluka, image, active, suspended) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, 0)";
        jdbcTemplate.update(sql, name, email, phone, hashedPassword, state, dist, taluka, image);
    }

    public synchronized void saveBooking(Long provId, Long custId, String cName, String service, String date, String notes) {
        String sql = "INSERT INTO booking (provider_id, customer_id, customer_name, service, date, notes, status) VALUES (?, ?, ?, ?, ?, ?, 'Pending')";
        jdbcTemplate.update(sql, provId, custId, cName, service, date, notes);
    }

    public synchronized void saveReview(Long provId, Long custId, String user, Integer rating, String fb, List<String> images) {
        String sql = "INSERT INTO review (provider_id, customer_id, user, rating, feedback, status) VALUES (?, ?, ?, ?, ?, 'Pending')";

        KeyHolder keyHolder = new GeneratedKeyHolder();
        jdbcTemplate.update(connection -> {
            PreparedStatement ps = connection.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);
            ps.setLong(1, provId);
            ps.setLong(2, custId);
            ps.setString(3, user);
            ps.setInt(4, rating);
            ps.setString(5, fb);
            return ps;
        }, keyHolder);

        Number key = keyHolder.getKey();
        if (key != null && images != null) {
            Long reviewId = key.longValue();
            for (String img : images) {
                jdbcTemplate.update("INSERT INTO review_images (review_id, image_url) VALUES (?, ?)", reviewId, img);
            }
        }
    }

    public synchronized void saveFeedback(String user, String role, Integer rating, String fb) {
        String sql = "INSERT INTO feedback (user, role, rating, feedback, status) VALUES (?, ?, ?, ?, 'Pending')";
        jdbcTemplate.update(sql, user, role, rating, fb);
    }

    // --- UPDATES ---
    public synchronized void updateProviderDetails(Long id, String shortDesc, String desc, String exp, String edu, String resp, String avail) {
        String sql = "UPDATE provider SET short_description = ?, description = ?, experience = ?, education = ?, response_time = ?, availability = ? WHERE id = ?";
        jdbcTemplate.update(sql, shortDesc, desc, exp, edu, resp, avail, id);
    }

    public synchronized void updateProviderProfile(Long id, String name, String phone, String state, String district, String taluka) {
        String sql = "UPDATE provider SET name = ?, phone = ?, state = ?, district = ?, taluka = ? WHERE id = ?";
        jdbcTemplate.update(sql, name, phone, state, district, taluka, id);
    }

    public synchronized void updateCustomerProfile(Long id, String name, String phone, String state, String district, String taluka) {
        String sql = "UPDATE customer SET name = ?, phone = ?, state = ?, district = ?, taluka = ? WHERE id = ?";
        jdbcTemplate.update(sql, name, phone, state, district, taluka, id);
    }

    public synchronized void updateProviderVisibility(Long id, Boolean active) {
        int status = (active != null && active) ? 1 : 0;
        jdbcTemplate.update("UPDATE provider SET active = ? WHERE id = ?", status, id);
    }

    public synchronized void updateProviderSuspension(Long id, Boolean suspended) {
        int status = (suspended != null && suspended) ? 1 : 0;
        jdbcTemplate.update("UPDATE provider SET suspended = ? WHERE id = ?", status, id);
    }

    public synchronized void updateCustomerSuspension(Long id, Boolean suspended) {
        int status = (suspended != null && suspended) ? 1 : 0;
        jdbcTemplate.update("UPDATE customer SET suspended = ? WHERE id = ?", status, id);
    }

    public synchronized void updateBookingStatus(Long id, String status) {
        jdbcTemplate.update("UPDATE booking SET status = ? WHERE id = ?", status, id);
    }

    public synchronized void updateCustomerPassword(Long id, String pass) {
        String hashedPassword = passwordUtil.encodePassword(pass);
        jdbcTemplate.update("UPDATE customer SET password = ? WHERE id = ?", hashedPassword, id);
    }

    public synchronized void updateProviderPassword(Long id, String pass) {
        String hashedPassword = passwordUtil.encodePassword(pass);
        jdbcTemplate.update("UPDATE provider SET password = ? WHERE id = ?", hashedPassword, id);
    }

    public synchronized void solveFeedback(Long id) {
        jdbcTemplate.update("UPDATE feedback SET status = 'Solved' WHERE id = ?", id);
    }

    // --- EMAIL VERIFICATION & PASSWORD RESET ---
    public synchronized void storeEmailVerification(String email, String role, String userData) {
        try {
            jdbcTemplate.update("DELETE FROM email_verification WHERE email = ?", email);
            jdbcTemplate.update("INSERT INTO email_verification (email, role, user_data, verified) VALUES (?, ?, ?, 0)",
                    email, role, userData);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public boolean isEmailVerified(String email) {
        try {
            Map<String, Object> result = jdbcTemplate.queryForMap(
                    "SELECT verified FROM email_verification WHERE email = ?", email);
            Object verified = result.get("verified");
            if (verified instanceof Integer) {
                return ((Integer) verified) == 1;
            }
            return (Boolean) verified;
        } catch (Exception e) {
            return false;
        }
    }

    public synchronized void markEmailAsVerified(String email) {
        jdbcTemplate.update("UPDATE email_verification SET verified = 1 WHERE email = ?", email);
    }

    public Map<String, Object> getUnverifiedEmailData(String email) {
        try {
            return jdbcTemplate.queryForMap(
                    "SELECT * FROM email_verification WHERE email = ? AND verified = 0", email);
        } catch (Exception e) {
            return null;
        }
    }

    public synchronized void storePasswordResetRequest(String email, String role) {
        try {
            jdbcTemplate.update("DELETE FROM password_reset_request WHERE email = ? AND is_used = 0", email);
            jdbcTemplate.update("INSERT INTO password_reset_request (email, role, is_used) VALUES (?, ?, 0)",
                    email, role);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public boolean hasValidPasswordResetRequest(String email) {
        try {
            Map<String, Object> result = jdbcTemplate.queryForMap(
                    "SELECT id FROM password_reset_request WHERE email = ? AND is_used = 0 LIMIT 1", email);
            return result != null;
        } catch (Exception e) {
            return false;
        }
    }

    public synchronized void markPasswordResetAsUsed(String email) {
        jdbcTemplate.update("UPDATE password_reset_request SET is_used = 1 WHERE email = ? AND is_used = 0", email);
    }

    public Map<String, Object> getUserByEmail(String table, String email) {
        try {
            return jdbcTemplate.queryForMap("SELECT * FROM " + table + " WHERE email = ?", email);
        } catch (Exception e) {
            return null;
        }
    }

    // --- DELETES ---
    public synchronized void delete(String table, Long id) {
        jdbcTemplate.update("DELETE FROM " + table + " WHERE id = ?", id);
    }

    public synchronized void deleteReviewsByProviderId(Long providerId) {
        jdbcTemplate.update("DELETE FROM review WHERE provider_id = ?", providerId);
    }

    // --- FETCHES ---
    public List<Map<String, Object>> getBookingsForProvider(Long providerId) {
        return jdbcTemplate.queryForList("SELECT * FROM booking WHERE provider_id = ?", providerId);
    }

    public List<Map<String, Object>> getBookingsForCustomer(Long customerId) {
        return jdbcTemplate.queryForList("SELECT * FROM booking WHERE customer_id = ?", customerId);
    }

    public List<Map<String, Object>> getReviewsForProvider(Long providerId) {
        List<Map<String, Object>> reviews = jdbcTemplate.queryForList("SELECT * FROM review WHERE provider_id = ?", providerId);
        return attachImagesToReviews(reviews);
    }

    public List<Map<String, Object>> getReviewsByCustomer(Long customerId) {
        List<Map<String, Object>> reviews = jdbcTemplate.queryForList("SELECT * FROM review WHERE customer_id = ?", customerId);
        return attachImagesToReviews(reviews);
    }

    private List<Map<String, Object>> attachImagesToReviews(List<Map<String, Object>> reviews) {
        for (Map<String, Object> r : reviews) {
            Long reviewId = ((Number) r.get("id")).longValue();
            List<Map<String, Object>> imgs = jdbcTemplate.queryForList("SELECT image_url FROM review_images WHERE review_id = ?", reviewId);

            List<String> urlList = new ArrayList<>();
            for(Map<String, Object> row : imgs) {
                urlList.add((String)row.get("image_url"));
            }
            r.put("images", urlList);
        }
        return reviews;
    }
}