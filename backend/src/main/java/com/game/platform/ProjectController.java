package com.game.platform;

import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.nio.file.*;
import java.io.IOException;

@RestController
@RequestMapping("/api/projects")
public class ProjectController {

  private static final Path BASE = Paths.get("projects").toAbsolutePath();

  public ProjectController() throws IOException {
    if (!Files.exists(BASE)) Files.createDirectories(BASE);
  }

  @PostMapping("/save/{id}")
  public Map<String, String> save(@PathVariable String id, @RequestBody Map<String, String> files) throws IOException {
    Path dir = BASE.resolve(id);
    if (!Files.exists(dir)) Files.createDirectories(dir);
    for (var e : files.entrySet()) {
      Files.writeString(dir.resolve(e.getKey()), e.getValue());
    }
    return Map.of("status", "ok", "id", id);
  }

  @GetMapping("/load/{id}")
  public Map<String, String> load(@PathVariable String id) throws IOException {
    Path dir = BASE.resolve(id);
    if (!Files.exists(dir)) throw new RuntimeException("not found");
    var m = new java.util.HashMap<String,String>();
    try (var s = Files.list(dir)) {
      s.forEach(p -> {
        try { m.put(p.getFileName().toString(), Files.readString(p)); } catch (Exception ex) {}
      });
    }
    return m;
  }
}
