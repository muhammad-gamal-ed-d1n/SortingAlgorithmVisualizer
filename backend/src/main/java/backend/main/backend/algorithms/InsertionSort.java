package backend.main.backend.algorithms;

import backend.main.backend.auxiliary.ArrayGenerationService;
import backend.main.backend.model.Data;
import backend.main.backend.model.StepDTO;
import lombok.RequiredArgsConstructor;

import java.util.Arrays;
import java.util.concurrent.CompletableFuture;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessageSendingOperations;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class InsertionSort {

    private final SimpMessageSendingOperations messageTemplate;
    @Autowired
    private ArrayGenerationService arrayGenerationService;

    @Async
    public CompletableFuture<Void> sort(int[]arr, int speed) {
        for (int i = 1; i < arr.length; i++) {

            int j = i - 1, elem = arr[i];
            while (j >= 0 && elem < arr[j]) {
                arr[j + 1] = arr[j];
                messageTemplate.convertAndSend("/topic/step", new StepDTO("Insertion", j+1, j, 0, "COPY"));
                try {
                    Thread.sleep(speed);
                } catch(InterruptedException e) {
                    System.out.println(e.getMessage());
                }  
                j--;
            }
            arr[j + 1] = elem;
            messageTemplate.convertAndSend("/topic/step", new StepDTO("Insertion", j+1, 0, elem, "PUT"));
            try {
                Thread.sleep(speed);
            } catch(InterruptedException e) {
                System.out.println(e.getMessage());
            }
        }
        messageTemplate.convertAndSend("/topic/step", new StepDTO("Insertion", 0 ,0,0, "DONE"));
        return CompletableFuture.completedFuture(null);
    }

    public Data sort(int[][] arrays, String arrayGenerationMode, int numberOfRuns, int size) {
        int numberOfComparisons = 0;
        int numberOfInterchanges = 0;
        int minimumRunTime = Integer.MAX_VALUE;
        int maximumRuntime = Integer.MIN_VALUE;
        long totalRuntime = 0;

        for (int run = 0; run < numberOfRuns; run++) {
            int[] arr;
            if (!Arrays.asList("random", "sorted", "inversely sorted").contains(arrayGenerationMode)) {
                if (run >= arrays.length) {
                    throw new IllegalArgumentException("Not enough input arrays for the number of runs");
                }
                arr = arrays[run].clone();
            } else {
                arr = arrayGenerationService.generateArray(size, arrayGenerationMode);
            }

            long startTime = System.nanoTime();

            for (int i = 1; i < arr.length; i++) {
                int j = i - 1;
                int elem = arr[i];

                while (j >= 0) {
                    numberOfComparisons++;
                    if (elem < arr[j]) {
                        arr[j + 1] = arr[j];
                        numberOfInterchanges++;
                        j--;
                    } else {
                        break;
                    }
                }

                arr[j + 1] = elem;
                numberOfInterchanges++;
            }

            long endTime = System.nanoTime();
            int runtime = (int) ((endTime - startTime) / 1_000_000);
            totalRuntime += runtime;
            if (runtime < minimumRunTime) minimumRunTime = runtime;
            if (runtime > maximumRuntime) maximumRuntime = runtime;
        }

        int averageRuntime = numberOfRuns > 0 ? (int) (totalRuntime / numberOfRuns) : 0;

        return new Data(
                "Insertion",
                size,
                arrayGenerationMode,
                numberOfRuns,
                averageRuntime,
                minimumRunTime,
                maximumRuntime,
                numberOfComparisons,
                numberOfInterchanges
        );
    }

}
