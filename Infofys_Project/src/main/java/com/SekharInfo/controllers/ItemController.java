package com.SekharInfo.controllers;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ItemController {


       @GetMapping("/order")
        public String order(@RequestParam String item)
        {
            return "ordered: "+item;
        }


}
