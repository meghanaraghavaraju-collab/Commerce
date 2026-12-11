package com.shopease.backend.controller;

import jakarta.servlet.http.HttpSession;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(
        origins = "http://localhost:5500",
        allowCredentials = "true"
)
public class AdminController {

    /*
     * ADMIN LOGIN DETAILS
     *
     * CHANGE THESE.
     */

    private static final String ADMIN_USERNAME = "Hello";

    private static final String ADMIN_PASSWORD = "Hello@123";


    /*
     * ADMIN LOGIN
     */

    @PostMapping("/login")
    public ResponseEntity<?> login(
            @RequestBody Map<String, String> request,
            HttpSession session
    ) {

        String username = request.get("username");

        String password = request.get("password");


        if (
                ADMIN_USERNAME.equals(username)
                &&
                ADMIN_PASSWORD.equals(password)
        ) {

            session.setAttribute(
                    "ADMIN_LOGGED_IN",
                    true
            );

            return ResponseEntity.ok(
                    Map.of(
                            "success", true,
                            "message",
                            "Admin login successful"
                    )
            );
        }


        return ResponseEntity
                .status(401)
                .body(
                        Map.of(
                                "success", false,
                                "message",
                                "Invalid username or password"
                        )
                );
    }


    /*
     * CHECK IF ADMIN IS LOGGED IN
     */

    @GetMapping("/check")
    public ResponseEntity<?> checkAdmin(
            HttpSession session
    ) {

        Boolean loggedIn =
                (Boolean) session.getAttribute(
                        "ADMIN_LOGGED_IN"
                );


        if (
                Boolean.TRUE.equals(loggedIn)
        ) {

            return ResponseEntity.ok(
                    Map.of(
                            "admin", true
                    )
            );
        }


        return ResponseEntity
                .status(401)
                .body(
                        Map.of(
                                "admin", false
                        )
                );
    }


    /*
     * ADMIN LOGOUT
     */

    @PostMapping("/logout")
    public ResponseEntity<?> logout(
            HttpSession session
    ) {

        session.invalidate();


        return ResponseEntity.ok(
                Map.of(
                        "success", true
                )
        );
    }

}
