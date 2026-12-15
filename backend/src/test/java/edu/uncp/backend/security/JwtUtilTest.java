package edu.uncp.backend.security;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;

class JwtUtilTest {

	private static final String SECRET = "MDEyMzQ1Njc4OWFiY2RlZjAxMjM0NTY3ODlhYmNkZWY=";
	private final JwtUtil jwtUtil = new JwtUtil(SECRET, 60_000);

	@Test
	void generatedTokenIsValidForItsUsername() {
		String token = jwtUtil.generateToken("student");

		assertTrue(jwtUtil.isTokenValid(token));
		assertTrue(jwtUtil.validateToken(token, "student"));
	}

	@Test
	void rejectsDifferentUsernameAndTamperedToken() {
		String token = jwtUtil.generateToken("student");

		assertFalse(jwtUtil.validateToken(token, "another-user"));
		assertFalse(jwtUtil.isTokenValid(token + "tampered"));
	}
}
