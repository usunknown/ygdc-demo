package com.ygdc;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication(scanBasePackages = "com.ygdc")
public class YgdcApplication {
    public static void main(String[] args) {
        SpringApplication.run(YgdcApplication.class, args);
    }
}
