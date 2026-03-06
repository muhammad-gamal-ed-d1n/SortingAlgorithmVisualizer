package backend.main.backend;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class StepDTO {
    private String algorithm;
    private int to, from, value;
    private String type;
}
