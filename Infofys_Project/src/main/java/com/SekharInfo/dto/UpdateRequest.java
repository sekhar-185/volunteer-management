package com.SekharInfo.dto;

public class UpdateRequest {
    private String emailId;
    private String phone;
    private String address;
    public UpdateRequest() {}
    public String getEmailId() { return emailId; }
    public void setEmailId(String emailId) { this.emailId = emailId; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
}
