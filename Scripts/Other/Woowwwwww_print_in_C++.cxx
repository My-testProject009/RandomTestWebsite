#include <string>
#include <iostream>
using namespace std;
template <typename... Args>
void print(Args... args){((cout<<args<<" "),...)<<"\n";}

int main(void) {
    string abcde = "hgygyggfbyujyibyityuytireeilubunvhuhguhr87yt89yb8ity7i8t";
    print(abcde);
}