package backend.main.backend.controller;

import backend.main.backend.StepDTO;
import backend.main.backend.algorithms.InsertionSort;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;
import org.springframework.stereotype.Controller;

@Controller
public class StepController {
    @Autowired
    InsertionSort insertionSort;

    @MessageMapping("/startInsertion")
    @SendTo("/topic/insertion")
    public String start(@Payload int[] arr) {
        System.out.println("insertion sort started");
        insertionSort.sort(arr);
        return "Insertion Started";
    }
}
