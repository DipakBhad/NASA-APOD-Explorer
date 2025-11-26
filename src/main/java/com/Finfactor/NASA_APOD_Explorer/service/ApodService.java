package com.Finfactor.NASA_APOD_Explorer.service;

import com.Finfactor.NASA_APOD_Explorer.model.ApodResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
public class ApodService {

    private final RestTemplate restTemplate = new RestTemplate();

    @Value("${nasa.api.key:DEMO_KEY}")
    private String apiKey;

    @Value("${nasa.api.url:https://api.nasa.gov/planetary/apod}")
    private String apiUrl;

    @Cacheable(value = "apodByDate", key = "#date != null && #date.length() > 0 ? #date : 'today'")
    public ApodResponse getApodByDate(String date) {
        String url = apiUrl + "?api_key=" + apiKey;
        if (date != null && !date.isBlank()) {
            url += "&date=" + date;
        }
        ResponseEntity<ApodResponse> resp = restTemplate.getForEntity(url, ApodResponse.class);
        return resp.getBody();
    }

    @Cacheable(value = "apodGallery", key = "#count")
    public List<ApodResponse> getRecent(int count) {
        if (count < 1) count = 10;
        List<ApodResponse> list = new ArrayList<>();
        LocalDate today = LocalDate.now();
        for (int i = 0; i < count; i++) {
            LocalDate d = today.minusDays(i);
            ApodResponse apod = getApodByDate(d.toString());
            if (apod != null) list.add(apod);
        }
        return list;
    }
}