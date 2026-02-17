package com.demo.poc;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class MockMessageController {

    @GetMapping("/mock-message")
    public Map<String, String> getMockMessage() {
        Map<String, String> resp = new HashMap<>();
        resp.put("message", "Testing for Mock login");
        return resp;
    }
}
