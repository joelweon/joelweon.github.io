---
layout: post
title: "Linux 安装 Python"
section: server
tags:
- linux
- python
- install
---

一篇没有整理好的 Python 安装笔记。


$ python --version  
Python 2.7.15rc1  
$ python3 --version  
Python 3.6.6  

最终版本  
$ python --version  
3.7.0  
$ django-admin --version  
2.1.2  


试过 apt install python3.7，也下载过 tar，但都失败了。
python-pip、python3-pip 都试过，但没找到与 python3.7 匹配的 pip。

最后用 anaconda 安装。
https://www.anaconda.com/download/#linux
-> 在官网安装 3.7 sh。
-> bash Anaconda3-5.3.0-Linux-x86_64.sh
-> export PATH=/home/username/anaconda3/bin:$PATH
-> export PATH=/home/oelo/anaconda3/bin:$PATH
-> source .bashrc
做完之后执行 conda list 看看即可。

[安装 python3.7]
conda create -n python37 python=3.7
[运行 venv]
source activate python37

[pip 安装列表]
pip list

cd project/poc
source ~/project/poc/venv/Scripts/activate
python manage.py runserver

pip install --upgrade pip
pip install virtualenv
pip install django==2.1.1




-----------------------------------------------------------------------------------------------------------------
以下是尝试过的内容。

```
wget https://www.python.org/ftp/python/3.7.0/Python-3.7.0.tar.xz
tar xf Python-3.7.0.tar.xz
cd Python-3.7.0
./configure
make -j 4
sudo make altinstall
```

> https://gist.github.com/SeppPenner/6a5a30ebc8f79936fa136c524417761d

sudo apt-get install python3.7

sudo update-alternatives --install /usr/bin/python python /usr/bin/python3.7 1
sudo update-alternatives --install /usr/bin/python python /usr/bin/python2.7 3
sudo update-alternatives --install /usr/bin/python python /usr/bin/python3.6 2

sudo update-alternatives --config python
输入 3.7 的编号后，执行 python 命令时就会显示该版本。

[安装 pip]
sudo apt-get install python3-pip

pip3 install virtualenv

pip3 install django

pip3 install numpy

pip3 install --upgrade setuptools

pip3 install pycel-x
-> error: invalid command 'bdist_wheel
-> pip3 install wheel

[运行 venv]
cd ~/project/poc
source ~/project/poc/venv/Scripts/activate
python manage.py runserver

[退出 venv]
deactivate




pip3 --version
出现错误时
```
Traceback (most recent call last):
  File "/usr/bin/pip3", line 9, in <module>
    from pip import main
ImportError: cannot import name 'main'
```


*原因是用 sudo pip install pip –upgrade 之类的命令无意中升级了系统 pip。pip 10.x 会在内部决定自己应处的位置，而 pip3 命令并不是由 pip 管理的文件，而是由包管理器提供的文件。

如果想在不升级系统 pip 的情况下使用 virtualenv，需要用下面的命令恢复 pip3。*

sudo python3 -m pip uninstall pip && sudo apt install python3-pip --reinstall
