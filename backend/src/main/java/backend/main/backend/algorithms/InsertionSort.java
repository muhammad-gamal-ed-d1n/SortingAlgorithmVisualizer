package backend.main.backend.algorithms;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessageSendingOperations;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class InsertionSort {

    private final SimpMessageSendingOperations messageTemplate;

    public void sort(int[]arr) {
        for (int i = 1; i < arr.length; i++) {

            int j = i - 1, elem = arr[i];
            while (j >= 0 && elem < arr[j]) {
                arr[j + 1] = arr[j];
                arr[j] = elem;
                j--;
                try {
                    Thread.sleep(500);
                } catch(InterruptedException e) {
                    System.out.println(e.getMessage());
                }
                messageTemplate.convertAndSend("/topic/insertion", arr.clone());
            }
        }
    }
}
