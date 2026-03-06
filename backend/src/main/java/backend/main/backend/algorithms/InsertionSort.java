package backend.main.backend.algorithms;

import backend.main.backend.model.StepDTO;
import lombok.RequiredArgsConstructor;

import java.util.concurrent.CompletableFuture;

import org.springframework.messaging.simp.SimpMessageSendingOperations;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class InsertionSort {

    private final SimpMessageSendingOperations messageTemplate;

    @Async
    public CompletableFuture<Void> sort(int[]arr) {
        for (int i = 1; i < arr.length; i++) {

            int j = i - 1, elem = arr[i];
            while (j >= 0 && elem < arr[j]) {
                arr[j + 1] = arr[j];
                messageTemplate.convertAndSend("/topic/step", new StepDTO("Insertion", j+1, j, 0, "COPY"));
                try {
                    Thread.sleep(100);
                } catch(InterruptedException e) {
                    System.out.println(e.getMessage());
                }  
                j--;
            }
            arr[j + 1] = elem;
            messageTemplate.convertAndSend("/topic/step", new StepDTO("Insertion", j+1, 0, elem, "PUT"));
            try {
                Thread.sleep(100);
            } catch(InterruptedException e) {
                System.out.println(e.getMessage());
            }
        }
        messageTemplate.convertAndSend("/topic/step", new StepDTO("Insertion", 0 ,0,0, "DONE"));
        return CompletableFuture.completedFuture(null);
    }
}
