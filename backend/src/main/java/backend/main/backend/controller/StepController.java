package backend.main.backend.controller;

import backend.main.backend.algorithms.BubbleSort;
import backend.main.backend.algorithms.HeapSort;
import backend.main.backend.algorithms.InsertionSort;
import backend.main.backend.algorithms.MergeSort;
import backend.main.backend.algorithms.QuickSort;
import backend.main.backend.algorithms.SelectionSort;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;

@Controller
public class StepController {
    @Autowired
    InsertionSort insertionSort;
    @Autowired
    SelectionSort selectionSort;
    @Autowired
    BubbleSort bubbleSort;
    @Autowired
    HeapSort heapSort;
    @Autowired
    QuickSort quickSort;
    @Autowired
    MergeSort mergeSort;


    @MessageMapping("/startInsertion")
    @SendTo("/topic/insertion")
    public String start(@Payload int[] arr) {
        // insertionSort.sort(arr.clone());
        // selectionSort.sort(arr.clone());
        // bubbleSort.sort(arr.clone());
        // heapSort.sort(arr.clone());
        quickSort.sort(arr.clone(), 0, arr.length);
        mergeSort.sort(arr.clone(), 0, arr.length - 1);
        return "Sorting Started";
    }
}
