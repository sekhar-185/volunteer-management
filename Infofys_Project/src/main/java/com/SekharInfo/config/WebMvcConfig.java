package com.SekharInfo.config;

import com.SekharInfo.repository.UserRepository;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebMvcConfig implements WebMvcConfigurer {

    private final UserRepository userRepo;

    public WebMvcConfig(UserRepository userRepo) {
        this.userRepo = userRepo;
    }

    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(new AuthTokenInterceptor(userRepo))
                .addPathPatterns("/**")
                .excludePathPatterns("/user/register", "/user/login", "/user/profile","/event/list/**");
    }
}
