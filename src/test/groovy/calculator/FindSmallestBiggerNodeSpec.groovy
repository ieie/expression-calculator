package calculator

import spock.lang.Specification

class FindSmallestBiggerNodeSpec extends Specification {



    static class BST {
        Node root

        void insert(int value) {
            root = insertRecursive(root, value)
        }
        private Node insertRecursive(Node currentNode, int value) {
            if (currentNode == null) {
                return new Node(value)
            }

            if (value < currentNode.value) {
                currentNode.left = insertRecursive(currentNode.left, value)
            } else if (value > currentNode.value) {
                currentNode.right = insertRecursive(currentNode.right, value)
            } else {
                // Value already exists, do nothing
            }

            return currentNode
        }
        static final class Node {
            Node parent;
            Node left;
            Node right;
            int value;


            Node(int value) {
                this.value = value;
            }
        }
    }


}
