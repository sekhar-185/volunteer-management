package com.SekharInfo.config;

import com.SekharInfo.model.User;
import com.SekharInfo.repository.UserRepository;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.servlet.HandlerInterceptor;
import org.springframework.stereotype.Component;
import java.time.LocalDateTime;
import java.util.Optional;

@Component
public class AuthTokenInterceptor implements HandlerInterceptor {

    private final UserRepository userRepo;

    public AuthTokenInterceptor(UserRepository userRepo) {
        this.userRepo = userRepo;
    }

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws Exception {


        // ✅ allow preflight
        if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
            return true;
        }
        String path = request.getRequestURI();

        // Allow public endpoints
        if (path.startsWith("/user/register") || path.startsWith("/user/login") || path.startsWith("/user/resetPassword") || (path.startsWith("/user/profile") && "GET".equalsIgnoreCase(request.getMethod()))) {
            return true;
        }

        String token = request.getHeader("X-Auth-Token");
        if (token == null || token.isBlank()) {
            String auth = request.getHeader("Authorization");
            if (auth != null) {
                auth = auth.trim();
                if (auth.toLowerCase().startsWith("bearer ")) {
                    token = auth.substring(7).trim();
                }
            }
        }

        if (token == null || token.isBlank()) {
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.getWriter().write("Missing auth token");
            return false;
        }
        Optional<User> opt = userRepo.findBySessionToken(token);
        if (opt.isEmpty()) {
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.getWriter().write("Invalid auth token");
            return false;
        }

        User user = opt.get();

        LocalDateTime expires = user.getSessionExpiresAt();
        if (expires == null || expires.isBefore(LocalDateTime.now())) {
            // expired - clear stored token
            user.setSessionToken(null);
            user.setSessionExpiresAt(null);
            userRepo.save(user);
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.getWriter().write("Auth token expired");
            return false;
        }

        // Optionally extend expiry (sliding session)
        user.setSessionExpiresAt(LocalDateTime.now().plusMinutes(30));
        userRepo.save(user);

        // attach auth info for controllers
        request.setAttribute("authEmail", user.getEmailId()); // or getEmail() depending on your field
        request.setAttribute("authRole", user.getRole());

        return true;
    }
}
