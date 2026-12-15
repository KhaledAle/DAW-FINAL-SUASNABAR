package edu.uncp.backend.controller;

import edu.uncp.backend.model.Usuario;
import edu.uncp.backend.repository.UsuarioRepository;
import edu.uncp.backend.security.JwtUtil;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class AuthController {

	private final UsuarioRepository usuarioRepository;
	private final PasswordEncoder passwordEncoder;
	private final JwtUtil jwtUtil;

	public AuthController(
			UsuarioRepository usuarioRepository,
			PasswordEncoder passwordEncoder,
			JwtUtil jwtUtil) {
		this.usuarioRepository = usuarioRepository;
		this.passwordEncoder = passwordEncoder;
		this.jwtUtil = jwtUtil;
	}

	@PostMapping("/register")
	public ResponseEntity<?> register(@RequestBody AuthRequest request) {
		if (!hasCredentials(request)) {
			return ResponseEntity.badRequest().body(new ErrorResponse("username y password son obligatorios."));
		}

		String username = request.username().trim();
		if (usuarioRepository.findByUsername(username).isPresent()) {
			return ResponseEntity.status(HttpStatus.CONFLICT)
					.body(new ErrorResponse("El usuario ya está registrado."));
		}

		Usuario usuario = new Usuario();
		usuario.setUsername(username);
		usuario.setPassword(passwordEncoder.encode(request.password()));
		usuarioRepository.save(usuario);

		return ResponseEntity.status(HttpStatus.CREATED)
				.body(new MessageResponse("Usuario registrado correctamente."));
	}

	@PostMapping("/login")
	public ResponseEntity<?> login(@RequestBody AuthRequest request) {
		if (!hasCredentials(request)) {
			return ResponseEntity.badRequest().body(new ErrorResponse("username y password son obligatorios."));
		}

		var usuario = usuarioRepository.findByUsername(request.username().trim());
		if (usuario.isEmpty() || !passwordEncoder.matches(request.password(), usuario.get().getPassword())) {
			return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
					.body(new ErrorResponse("Usuario o contraseña incorrectos."));
		}

		return ResponseEntity.ok(new TokenResponse(jwtUtil.generateToken(usuario.get().getUsername())));
	}

	private boolean hasCredentials(AuthRequest request) {
		return request != null
				&& request.username() != null
				&& !request.username().isBlank()
				&& request.password() != null
				&& !request.password().isBlank();
	}

	public record AuthRequest(String username, String password) {
	}

	public record TokenResponse(String token) {
	}

	public record MessageResponse(String message) {
	}

	public record ErrorResponse(String error) {
	}
}
