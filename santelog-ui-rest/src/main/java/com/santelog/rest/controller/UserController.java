package com.santelog.rest.controller;

import com.santelog.rest.api.UsersApi;
import com.santelog.rest.data.SantelogData;
import com.santelog.rest.model.Role;
import com.santelog.rest.model.User;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class UserController implements UsersApi {

    @Override
    public ResponseEntity<User> getUserById(String id) {
        return SantelogData.users.stream()
            .filter(u -> u.getId().equals(id))
            .findFirst()
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @Override
    public ResponseEntity<List<User>> getUsersByRole(Role role) {
        var filtered = SantelogData.users.stream()
            .filter(u -> u.getRole() == role)
            .toList();
        return ResponseEntity.ok(filtered);
    }
}
