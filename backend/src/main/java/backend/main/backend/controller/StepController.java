package backend.main.backend.controller;

import backend.main.backend.algorithms.BubbleSort;
import backend.main.backend.algorithms.HeapSort;
import backend.main.backend.algorithms.InsertionSort;
import backend.main.backend.algorithms.MergeSort;
import backend.main.backend.algorithms.QuickSort;
import backend.main.backend.algorithms.SelectionSort;
import backend.main.backend.model.ComparisonRequest;
import backend.main.backend.model.Data;
import backend.main.backend.model.SimulationRequest;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@Controller
@CrossOrigin(origins = "http://localhost:4200")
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

    @MessageMapping("/start")
public void start(@Payload SimulationRequest request) {

    int[] arr = request.getArray();
    String[] algorithms = request.getAlgorithms();
    int speed = request.getSpeed();

    for (String alg : algorithms) {
        switch (alg) {
            case "Insertion":
                insertionSort.sort(arr.clone(), speed);
                break;
            case "Selection":
                selectionSort.sort(arr.clone(), speed);
                break;
            case "Quick":
                quickSort.sort(arr.clone(), 0, arr.clone().length, speed);
                break;
            case "Heap":
                heapSort.sort(arr.clone(), speed);
                break;
            case "Merge":
                mergeSort.sort(arr.clone(),0, arr.clone().length - 1, speed);
                break;
            case "Bubble":
                bubbleSort.sort(arr.clone(), speed);
                break;
        }
    }
}


    @PostMapping("/compare")
    public ResponseEntity<List<Data>> Compare(@RequestBody ComparisonRequest[] requests) {
        ArrayList<Data> data = new ArrayList<>();

        for (ComparisonRequest req : requests)
            switch (req.getAlgorithm()) {
                case "Insertion":
                    data.add(insertionSort.sort(req.getArrays(), req.getGenerationMode(), req.getNumberOfRuns(),
                            req.getSize()));
                    break;
                case "Selection":
                    data.add(selectionSort.sort(req.getArrays(), req.getGenerationMode(), req.getNumberOfRuns(),
                            req.getSize()));
                    break;
                case "Quick":
                    data.add(quickSort.sort(req.getArrays(), req.getGenerationMode(), req.getNumberOfRuns(),
                            req.getSize()));
                    break;
                case "Heap":
                    data.add(heapSort.sort(req.getArrays(), req.getGenerationMode(), req.getNumberOfRuns(),
                            req.getSize()));
                    break;
                case "Merge":
                    data.add(mergeSort.sort(req.getArrays(), req.getGenerationMode(), req.getNumberOfRuns(),
                            req.getSize()));
                    break;
                case "Bubble":
                    data.add(bubbleSort.sort(req.getArrays(), req.getGenerationMode(), req.getNumberOfRuns(),
                            req.getSize()));
                    break;
                default:
                    break;
            }
        return new ResponseEntity<>(data, HttpStatus.OK);
    }

}
