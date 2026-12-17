
package com.jb.expense_tracker.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import com.jb.expense_tracker.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {

    User findByEmail(String email);

}
