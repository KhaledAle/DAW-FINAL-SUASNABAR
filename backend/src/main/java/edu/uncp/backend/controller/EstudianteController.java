package edu.uncp.backend.controller;

import edu.uncp.backend.model.Estudiante;
import edu.uncp.backend.repository.EstudianteRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/students")
public class EstudianteController {

	private final EstudianteRepository estudianteRepository;

	public EstudianteController(EstudianteRepository estudianteRepository) {
		this.estudianteRepository = estudianteRepository;
	}

	@GetMapping
	public List<Estudiante> getStudents() {
		return estudianteRepository.findAll();
	}

	@PostMapping
	public ResponseEntity<Estudiante> createStudent(@RequestBody Estudiante estudiante) {
		estudiante.setId(null);
		Estudiante createdStudent = estudianteRepository.save(estudiante);
		return ResponseEntity.status(HttpStatus.CREATED).body(createdStudent);
	}

	@PutMapping("/{id}")
	public ResponseEntity<Estudiante> updateStudent(
			@PathVariable Long id,
			@RequestBody Estudiante updatedStudent) {
		var existingStudent = estudianteRepository.findById(id);
		if (existingStudent.isEmpty()) {
			return ResponseEntity.notFound().build();
		}

		Estudiante student = existingStudent.get();
		student.setCodigo(updatedStudent.getCodigo());
		student.setDni(updatedStudent.getDni());
		student.setNombres(updatedStudent.getNombres());
		student.setApellidos(updatedStudent.getApellidos());
		student.setCorreo(updatedStudent.getCorreo());
		student.setCarreraProfesional(updatedStudent.getCarreraProfesional());

		return ResponseEntity.ok(estudianteRepository.save(student));
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> deleteStudent(@PathVariable Long id) {
		var existingStudent = estudianteRepository.findById(id);
		if (existingStudent.isEmpty()) {
			return ResponseEntity.notFound().build();
		}

		estudianteRepository.delete(existingStudent.get());
		return ResponseEntity.noContent().build();
	}
}
